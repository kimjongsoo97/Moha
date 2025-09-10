CREATE SCHEMA "movies";

CREATE SCHEMA "app";

CREATE TABLE movies.movies
(
    tmdb_movie_id   bigint PRIMARY KEY NOT NULL,
    title           text               NOT NULL,
    original_title  text               NOT NULL,
    overview        text,
    adult           boolean            NOT NULL,
    release_date    date,
    origin_country  text[],
    runtime         int,
    director        text,
    vote_count      int                NOT NULL DEFAULT 0,
    poster_path     text,
    backdrop_path   text,
    created_at      timestamptz        NOT NULL,
    updated_at      timestamptz        NOT NULL,

    -- 상태 관리용 컬럼
    status          varchar(20)        DEFAULT 'pending',
    attempt_count   int                DEFAULT 0,
    last_attempted_at timestamptz
);

CREATE TABLE "movies"."genres"
(
    "tmdb_genre_id" int  NOT NULL,
    "genre_name"    text NOT NULL,
    PRIMARY KEY ("tmdb_genre_id")
);

CREATE TABLE "movies"."keywords"
(
    "tmdb_keyword_id" bigint NOT NULL,
    "keyword_name"    text   NOT NULL,
    "count"           bigint,
    PRIMARY KEY ("tmdb_keyword_id")
);

CREATE TABLE "movies"."movie_keywords"
(
    "tmdb_keyword_id" bigint NOT NULL,
    "tmdb_movie_id"   bigint NOT NULL,
    PRIMARY KEY ("tmdb_keyword_id", "tmdb_movie_id")
);

CREATE TABLE "movies"."movie_genres"
(
    "tmdb_genres_id" bigint NOT NULL,
    "tmdb_movie_id2" bigint NOT NULL,
    PRIMARY KEY ("tmdb_genres_id")
);

CREATE TABLE "app"."user_account"
(
    "user_id"        bigint PRIMARY KEY  NOT NULL,
    "email"          varchar(320) UNIQUE NOT NULL,
    "password_hash"  varchar(255),
    "nickname"       varchar(40) UNIQUE  NOT NULL,
    "oauth_provider" varchar(12)         NOT NULL,
    "provider_uid"   varchar(128),
    "is_active"      boolean             NOT NULL DEFAULT true,
    "deleted_at"     timestamptz,
    "created_at"     timestamptz         NOT NULL DEFAULT (now()),
    "updated_at"     timestamptz         NOT NULL DEFAULT (now())
);

CREATE TABLE "app"."user_profile"
(
    "user_id"                bigint PRIMARY KEY NOT NULL,
    "onboarding_type"        text,
    "onboarding_profile_url" text,
    "one_liner"              text,
    "hashtags"               text[] NOT NULL,
    "show_my_rating"         boolean,
    "created_at"             timestamptz        NOT NULL DEFAULT (now()),
    "updated_at"             timestamptz        NOT NULL DEFAULT (now())
);

CREATE TABLE "app"."user_rating"
(
    "user_id"       bigint   NOT NULL,
    "tmdb_movie_id" bigint   NOT NULL,
    "rating"        smallint NOT NULL,
    PRIMARY KEY ("user_id", "tmdb_movie_id")
);

CREATE TABLE "app"."wishlist"
(
    "user_id"       bigint      NOT NULL,
    "tmdb_movie_id" bigint      NOT NULL,
    "created_at"    timestamptz NOT NULL DEFAULT (now()),
    PRIMARY KEY ("user_id", "tmdb_movie_id")
);

CREATE TABLE "app"."user_genre"
(
    "user_id"    bigint        NOT NULL,
    "trait_code" varchar(20)   NOT NULL,
    "score"      numeric(4, 3) NOT NULL,
    PRIMARY KEY ("user_id", "trait_code")
);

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
    ADD CONSTRAINT "FK_movies_TO_movie_genres" FOREIGN KEY ("tmdb_movie_id2") REFERENCES "movies"."movies" ("tmdb_movie_id");

ALTER TABLE "movies"."movie_genres"
    ADD CONSTRAINT "FK_genres_TO_movie_genres" FOREIGN KEY ("tmdb_genres_id") REFERENCES "movies"."genres" ("tmdb_genre_id");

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
