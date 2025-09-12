-- 스키마 정의
CREATE SCHEMA "movies";

CREATE SCHEMA "app";

-- OAuth 공급자 및 장르 특성을 위한 ENUM 타입 정의
CREATE TYPE oauth_provider_type AS ENUM ('LOCAL', 'GOOGLE');
CREATE TYPE genre_trait_type AS ENUM ('ACTION', 'THRILLER', 'ROMANCE', 'SF', 'DRAMA', 'COMEDY', 'ANIMATION');

---
-- 'movies' 스키마 테이블
---
CREATE TABLE "movies"."movies"
(
    "tmdb_movie_id"  bigint PRIMARY KEY NOT NULL,
    "title"          text               NOT NULL,
    "original_title" text               NOT NULL,
    "overview"       text,
    "adult"          boolean            NOT NULL,
    "release_date"   date,
    "origin_country" text[],
    "runtime"        int,
    "director"       text,
    "vote_count"     int                NOT NULL DEFAULT 0,
    "poster_path"    text,
    "backdrop_path"  text,
    "created_at"     timestamptz        NOT NULL,
    "updated_at"     timestamptz        NOT NULL,

    -- 상태관리용
    "status"          varchar(20)        DEFAULT 'pending',
    "attempt_count"   int                DEFAULT 0,
    "last_attempted_at" timestamptz

);

COMMENT ON COLUMN "movies"."movies"."tmdb_movie_id" IS 'TMDB movie id';

CREATE TABLE "movies"."genres"
(
    "tmdb_genre_id" int  NOT NULL,
    "genre_name"    text NOT NULL,
    PRIMARY KEY ("tmdb_genre_id")
);

CREATE TABLE "movies"."movie_genres"
(
    "tmdb_movie_id" bigint NOT NULL,
    "tmdb_genre_id" int    NOT NULL,
    PRIMARY KEY ("tmdb_movie_id", "tmdb_genre_id")
);

CREATE TABLE "movies"."keywords"
(
    "tmdb_keyword_id" bigint NOT NULL,
    "keyword_name"    text   NOT NULL,
    "count"           bigint,
    PRIMARY KEY ("tmdb_keyword_id")
);

COMMENT ON COLUMN "movies"."keywords"."count" IS '사용하지 않는다면 삭제할 수 있습니다.';

CREATE TABLE "movies"."movie_keywords"
(
    "tmdb_keyword_id" bigint NOT NULL,
    "tmdb_movie_id"   bigint NOT NULL,
    PRIMARY KEY ("tmdb_keyword_id", "tmdb_movie_id")
);

---
-- 'app' 스키마 테이블
---
CREATE TABLE "app"."user_account"
(
    "user_id"        bigint PRIMARY KEY          NOT NULL,
    "email"          varchar(320) UNIQUE         NOT NULL,
    "password_hash"  varchar(255),
    "nickname"       varchar(40) UNIQUE          NOT NULL,
    "oauth_provider" oauth_provider_type         NOT NULL,
    "provider_uid"   varchar(128),
    "show_my_rating" boolean,
    "is_active"      boolean                     NOT NULL DEFAULT true,
    "deleted_at"     timestamptz,
    "created_at"     timestamptz                 NOT NULL DEFAULT (now()),
    "updated_at"     timestamptz                 NOT NULL DEFAULT (now())
);

COMMENT ON COLUMN "app"."user_account"."email" IS '소셜 로그인 시 입력/제공되는 이메일';
COMMENT ON COLUMN "app"."user_account"."password_hash" IS 'LOCAL 로그인 시에만 사용';
COMMENT ON COLUMN "app"."user_account"."oauth_provider" IS 'LOCAL/GOOGLE 등 로그인 제공자';


CREATE TABLE "app"."user_profile"
(
    "user_id"                bigint PRIMARY KEY NOT NULL,
    "onboarding_type"        text,
    "onboarding_profile_url" text,
    "one_liner"              text,
    "hashtags"               jsonb  DEFAULT '{}'::jsonb,
    "level"                  int,
    "can_refresh"            boolean,
    "created_at"             timestamptz        NOT NULL DEFAULT (now()),
    "updated_at"             timestamptz        NOT NULL DEFAULT (now())
);

COMMENT ON COLUMN "app"."user_profile"."hashtags"
    IS 'jsonb 형태로 관리. {"액션": true, "로맨스": false} 같은 구조. GIN index 권장';

CREATE TABLE "app"."user_rating"
(
    "user_id"       bigint   NOT NULL,
    "tmdb_movie_id" bigint   NOT NULL,
    "rating"        smallint NOT NULL,
    PRIMARY KEY ("user_id", "tmdb_movie_id"),
    CONSTRAINT "user_rating_rating_check" CHECK (rating >= 0 AND rating <= 5)
);

COMMENT ON COLUMN "app"."user_rating"."rating" IS '0..5 (CHECK)';

CREATE TABLE "app"."wishlist"
(
    "user_id"       bigint      NOT NULL,
    "tmdb_movie_id" bigint      NOT NULL,
    "created_at"    timestamptz NOT NULL DEFAULT (now()),
    PRIMARY KEY ("user_id", "tmdb_movie_id")
);

CREATE TABLE "app"."user_genre"
(
    "user_id"    bigint            NOT NULL,
    "trait_code" genre_trait_type  NOT NULL,
    "score"      numeric(4, 3)     NOT NULL,
    PRIMARY KEY ("user_id", "trait_code"),
    CONSTRAINT "user_genre_score_check" CHECK (score >= 0 AND score <= 1)
);

COMMENT ON COLUMN "app"."user_genre"."trait_code" IS '장르 특성 코드';
COMMENT ON COLUMN "app"."user_genre"."score" IS '0..1 (CHECK)';

---
-- 인덱스 및 외래 키 제약 조건
---
CREATE INDEX "idx_user_rating__movie_rating" ON "app"."user_rating" ("tmdb_movie_id", "rating");

COMMENT
ON COLUMN "movies"."movies"."tmdb_movie_id" IS 'TMDB movie id';

COMMENT
ON COLUMN "movies"."keywords"."count" IS '사용하지 않는다면 지울 수 도 있음';

COMMENT
ON COLUMN "app"."user_account"."email" IS '소셜시 입력 이메일 oauth 시 받는 google 이메일';

COMMENT
ON COLUMN "app"."user_account"."password_hash" IS 'LOCAL일 때만';

COMMENT
ON COLUMN "app"."user_account"."oauth_provider" IS 'enum: LOCAL/GOOGLE';

COMMENT
ON COLUMN "app"."user_profile"."hashtags" IS 'GIN index recommended';

COMMENT
ON COLUMN "app"."user_rating"."rating" IS '0..5 (CHECK)';

COMMENT
ON COLUMN "app"."user_genre"."trait_code" IS 'enum: ACTION,THRILLER,ROMANCE,SF,DRAMA,COMEDY,ANIMATION';

COMMENT
ON COLUMN "app"."user_genre"."score" IS '0..1 (CHECK)';

ALTER TABLE "movies"."movie_keywords"
    ADD CONSTRAINT "FK_movies_TO_movie_keywords" FOREIGN KEY ("tmdb_movie_id") REFERENCES "movies"."movies" ("tmdb_movie_id");

ALTER TABLE "movies"."movie_keywords"
    ADD CONSTRAINT "FK_keywords_TO_movie_keywords" FOREIGN KEY ("tmdb_keyword_id") REFERENCES "movies"."keywords" ("tmdb_keyword_id");

ALTER TABLE "movies"."movie_genres"
    ADD CONSTRAINT "FK_movies_TO_movie_genres" FOREIGN KEY ("tmdb_movie_id") REFERENCES "movies"."movies" ("tmdb_movie_id");

ALTER TABLE "movies"."movie_genres"
    ADD CONSTRAINT "FK_genres_TO_movie_genres" FOREIGN KEY ("tmdb_genre_id") REFERENCES "movies"."genres" ("tmdb_genre_id");

ALTER TABLE "app"."user_profile"
    ADD FOREIGN KEY ("user_id") REFERENCES "app"."user_account" ("user_id");

ALTER TABLE "app"."user_rating"
    ADD FOREIGN KEY ("user_id") REFERENCES "app"."user_account" ("user_id");

ALTER TABLE "app"."user_rating"
    ADD FOREIGN KEY ("tmdb_movie_id") REFERENCES "movies"."movies" ("tmdb_movie_id");

ALTER TABLE "app"."wishlist"
    ADD FOREIGN KEY ("user_id") REFERENCES "app"."user_account" ("user_id");

ALTER TABLE "app"."wishlist"
    ADD FOREIGN KEY ("tmdb_movie_id") REFERENCES "movies"."movies" ("tmdb_movie_id");

ALTER TABLE "app"."user_genre"
    ADD FOREIGN KEY ("user_id") REFERENCES "app"."user_account" ("user_id");

-- 개발 완료 이후 jpa 세팅을 none 으로 수정, 후 실행필요 (DB에서 조건부 UNIQUE 키 설정이 JPA 에서는 불가능)


-- 1. 기존 UNIQUE 제약 제거
ALTER TABLE app.user_account DROP CONSTRAINT IF EXISTS user_account_email_key;
ALTER TABLE app.user_account DROP CONSTRAINT IF EXISTS user_account_nickname_key;

-- 2. 조건부 유니크 인덱스 생성
-- 활성 사용자(is_active=true)에서만 이메일 유니크
CREATE UNIQUE INDEX IF NOT EXISTS ux_user_active_email
    ON app.user_account (lower(email))
    WHERE is_active = true;

-- 활성 사용자(is_active=true)에서만 닉네임 유니크
CREATE UNIQUE INDEX IF NOT EXISTS ux_user_active_nickname
    ON app.user_account (lower(nickname))
    WHERE is_active = true;
