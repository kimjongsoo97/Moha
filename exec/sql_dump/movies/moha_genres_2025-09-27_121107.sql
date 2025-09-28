--
-- PostgreSQL database dump
--

-- Dumped from database version 16.10 (Debian 16.10-1.pgdg13+1)
-- Dumped by pg_dump version 16.3

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: genres; Type: TABLE; Schema: movies; Owner: moha
--

CREATE TABLE movies.genres (
    genre_id integer NOT NULL,
    tmdb_genre_id integer,
    genre_name text NOT NULL
);


ALTER TABLE movies.genres OWNER TO moha;

--
-- Name: genres_genre_id_seq; Type: SEQUENCE; Schema: movies; Owner: moha
--

CREATE SEQUENCE movies.genres_genre_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE movies.genres_genre_id_seq OWNER TO moha;

--
-- Name: genres_genre_id_seq; Type: SEQUENCE OWNED BY; Schema: movies; Owner: moha
--

ALTER SEQUENCE movies.genres_genre_id_seq OWNED BY movies.genres.genre_id;


--
-- Name: genres genre_id; Type: DEFAULT; Schema: movies; Owner: moha
--

ALTER TABLE ONLY movies.genres ALTER COLUMN genre_id SET DEFAULT nextval('movies.genres_genre_id_seq'::regclass);


--
-- Data for Name: genres; Type: TABLE DATA; Schema: movies; Owner: moha
--

COPY movies.genres (genre_id, tmdb_genre_id, genre_name) FROM stdin;
1	18	드라마
2	27	공포
3	35	코미디
4	14	판타지
5	80	범죄
6	10402	음악
7	10749	로맨스
8	28	액션
9	12	모험
10	878	SF
11	9648	미스터리
12	37	서부
13	99	다큐멘터리
14	53	스릴러
15	16	애니메이션
16	10751	가족
17	10770	TV 영화
18	36	역사
19	10752	전쟁
\.


--
-- Name: genres_genre_id_seq; Type: SEQUENCE SET; Schema: movies; Owner: moha
--

SELECT pg_catalog.setval('movies.genres_genre_id_seq', 1, false);


--
-- Name: genres genres_pkey; Type: CONSTRAINT; Schema: movies; Owner: moha
--

ALTER TABLE ONLY movies.genres
    ADD CONSTRAINT genres_pkey PRIMARY KEY (genre_id);


--
-- Name: genres genres_tmdb_genre_id_key; Type: CONSTRAINT; Schema: movies; Owner: moha
--

ALTER TABLE ONLY movies.genres
    ADD CONSTRAINT genres_tmdb_genre_id_key UNIQUE (tmdb_genre_id);


--
-- PostgreSQL database dump complete
--

