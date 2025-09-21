-- 스키마 정의
CREATE SCHEMA IF NOT EXISTS movies;
CREATE SCHEMA IF NOT EXISTS app;

-- ENUM 정의
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'oauth_provider_type') THEN
CREATE TYPE oauth_provider_type AS ENUM ('LOCAL', 'GOOGLE');
END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'genre_trait_type') THEN
CREATE TYPE genre_trait_type AS ENUM ('ACTION_ADVENTURE', 'FANTASY_SF', 'DRAMA', 'COMEDY_FAMILY', 'THRILLER', 'ROMANCE', 'DOCUMENTARY');
END IF;
END$$;

---
-- movies 스키마 테이블
---

-- 영화 테이블
CREATE TABLE movies.movies
(
    movie_id         BIGSERIAL PRIMARY KEY,          -- 내부 고유 PK
    tmdb_movie_id    BIGINT UNIQUE,                  -- TMDB ID (중복 방지)

    title            TEXT NOT NULL,
    original_title   TEXT NOT NULL,
    overview         TEXT,
    adult            BOOLEAN NOT NULL,
    release_date     DATE,
    origin_country   TEXT[],
    runtime          INT,
    director         TEXT,
    vote_count       INT NOT NULL DEFAULT 0,
    poster_path      TEXT,
    backdrop_path    TEXT,
    keywords         TEXT[] DEFAULT '{}',

    created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at       TIMESTAMPTZ NOT NULL DEFAULT now(),

    -- 상태관리용
    status           VARCHAR(20) DEFAULT 'pending',
    attempt_count    INT DEFAULT 0,
    last_attempted_at TIMESTAMPTZ,
    movie_vector vector(128),
    genre_cache TEXT[]
);

COMMENT ON COLUMN movies.movies.tmdb_movie_id IS 'TMDB movies id';

-- 장르 테이블
CREATE TABLE movies.genres
(
    genre_id        SERIAL PRIMARY KEY,             -- 내부 고유 PK
    tmdb_genre_id   INT UNIQUE,                     -- TMDB 장르 ID
    genre_name      TEXT NOT NULL
);

-- 영화-장르 매핑 테이블
CREATE TABLE movies.movie_genres
(
    movie_id    BIGINT NOT NULL,
    genre_id    INT    NOT NULL,
    PRIMARY KEY (movie_id, genre_id),
    CONSTRAINT fk_movie_genres_movie
        FOREIGN KEY (movie_id) REFERENCES movies.movies (movie_id) ON DELETE CASCADE,
    CONSTRAINT fk_movie_genres_genre
        FOREIGN KEY (genre_id) REFERENCES movies.genres (genre_id) ON DELETE CASCADE
);

---
-- app 스키마 테이블
---

-- 유저 계정
CREATE TABLE app.user_account
(
    user_id        BIGSERIAL PRIMARY KEY,
    email          VARCHAR(320) NOT NULL,
    password_hash  VARCHAR(255),
    nickname       VARCHAR(40) NOT NULL,
    oauth_provider oauth_provider_type NOT NULL,
    provider_uid   VARCHAR(128),
    show_my_rating BOOLEAN,
    is_active      BOOLEAN NOT NULL DEFAULT true,
    deleted_at     TIMESTAMPTZ,
    created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at     TIMESTAMPTZ NOT NULL DEFAULT now(),

    CONSTRAINT uq_user_email UNIQUE (email),
    CONSTRAINT uq_user_nickname UNIQUE (nickname)
);

-- 유저 프로필
CREATE TABLE app.user_profile
(
    user_id                BIGINT PRIMARY KEY,
    onboarding_type        TEXT,
    onboarding_profile_url TEXT,
    one_liner              TEXT,
    hashtags               JSONB DEFAULT '{}'::jsonb,
    level                  INT,
    can_refresh            BOOLEAN,
    created_at             TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at             TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT fk_user_profile_account
        FOREIGN KEY (user_id) REFERENCES app.user_account (user_id) ON DELETE CASCADE
);

-- 유저 평점
CREATE TABLE app.user_rating
(
    user_id    BIGINT   NOT NULL,
    movie_id   BIGINT   NOT NULL,
    rating     SMALLINT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (user_id, movie_id),
    CONSTRAINT user_rating_rating_check CHECK (rating >= 1 AND rating <= 10),
    CONSTRAINT fk_user_rating_user FOREIGN KEY (user_id) REFERENCES app.user_account (user_id) ON DELETE CASCADE,
    CONSTRAINT fk_user_rating_movie FOREIGN KEY (movie_id) REFERENCES movies.movies (movie_id) ON DELETE CASCADE
);

-- 유저 위시리스트
CREATE TABLE app.wishlist
(
    user_id    BIGINT NOT NULL,
    movie_id   BIGINT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (user_id, movie_id),
    CONSTRAINT fk_wishlist_user FOREIGN KEY (user_id) REFERENCES app.user_account (user_id) ON DELETE CASCADE,
    CONSTRAINT fk_wishlist_movie FOREIGN KEY (movie_id) REFERENCES movies.movies (movie_id) ON DELETE CASCADE
);

-- 유저 장르 특성
CREATE TABLE app.user_genre
(
    user_id    BIGINT NOT NULL,
    trait_code genre_trait_type NOT NULL,
    score      NUMERIC(4, 1) NOT NULL,
    PRIMARY KEY (user_id, trait_code),
    CONSTRAINT user_genre_score_check CHECK (score >= 0 AND score <= 10),
    CONSTRAINT fk_user_genre_user FOREIGN KEY (user_id) REFERENCES app.user_account (user_id) ON DELETE CASCADE
);

---
-- 인덱스 & 조건부 Unique
---

-- 평점 인덱스
CREATE INDEX idx_user_rating__movie_rating
    ON app.user_rating (movie_id, rating);


-- 리스트: 내 평점 최신순
CREATE INDEX IF NOT EXISTS idx_user_rating__user_updated
    ON app.user_rating (user_id, updated_at DESC);

-- 리스트: 내 위시리스트 최신순
CREATE INDEX IF NOT EXISTS idx_wishlist__user_created
    ON app.wishlist (user_id, created_at DESC);

-- 장르 매핑 조인
CREATE INDEX IF NOT EXISTS idx_movie_genres__movie ON movies.movie_genres (movie_id);
CREATE INDEX IF NOT EXISTS idx_movie_genres__genre ON movies.movie_genres (genre_id);

-- 해시태그 JSONB 검색(키/값 필터가 있을 경우)
CREATE INDEX IF NOT EXISTS idx_user_profile__hashtags_gin
    ON app.user_profile USING gin (hashtags);


-- user_account 생성 시, 자동으로 user_genre 생성해주는 트리거
CREATE OR REPLACE FUNCTION app.init_user_genre() RETURNS trigger AS $$
BEGIN
INSERT INTO app.user_genre (user_id, trait_code, score)
SELECT NEW.user_id, v, 0.0
FROM unnest(enum_range(NULL::genre_trait_type)) AS v
WHERE NOT EXISTS (
    SELECT 1 FROM app.user_genre ug
    WHERE ug.user_id = NEW.user_id AND ug.trait_code = v
);
RETURN NEW;
END
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_user_genre_defaults ON app.user_account;
CREATE TRIGGER trg_user_genre_defaults
    AFTER INSERT ON app.user_account
    FOR EACH ROW EXECUTE FUNCTION app.init_user_genre();


-- 조건부 유니크 (활성 사용자만)
CREATE UNIQUE INDEX IF NOT EXISTS ux_user_active_email
    ON app.user_account (lower(email))
    WHERE is_active = true;

CREATE UNIQUE INDEX IF NOT EXISTS ux_user_active_nickname
    ON app.user_account (lower(nickname))
    WHERE is_active = true;

-- GIN 인덱스 생성
CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE INDEX idx_movies_title_trgm
    ON movies.movies USING gin (title gin_trgm_ops);

CREATE INDEX idx_movies_original_title_trgm
    ON movies.movies USING gin (original_title gin_trgm_ops);

CREATE INDEX idx_movies_genre_cache_gin
    ON movies.movies USING gin (genre_cache);

-- genre_cache 채워넣기용
UPDATE movies.movies m
SET genre_cache = sub.genres
    FROM (
    SELECT mg.movie_id, ARRAY_AGG(g.genre_name ORDER BY g.genre_name) AS genres
    FROM movies.movie_genres mg
    JOIN movies.genres g ON g.genre_id = mg.genre_id
    GROUP BY mg.movie_id
) sub
WHERE m.movie_id = sub.movie_id;