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
-- Name: user_account; Type: TABLE; Schema: app; Owner: moha
--

CREATE TABLE app.user_account (
    user_id bigint NOT NULL,
    email character varying(320) NOT NULL,
    password_hash character varying(255),
    nickname character varying(40) NOT NULL,
    oauth_provider public.oauth_provider_type NOT NULL,
    provider_uid character varying(128),
    show_my_rating boolean,
    is_active boolean DEFAULT true NOT NULL,
    deleted_at timestamp with time zone,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE app.user_account OWNER TO moha;

--
-- Name: user_account_user_id_seq; Type: SEQUENCE; Schema: app; Owner: moha
--

CREATE SEQUENCE app.user_account_user_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE app.user_account_user_id_seq OWNER TO moha;

--
-- Name: user_account_user_id_seq; Type: SEQUENCE OWNED BY; Schema: app; Owner: moha
--

ALTER SEQUENCE app.user_account_user_id_seq OWNED BY app.user_account.user_id;


--
-- Name: user_account user_id; Type: DEFAULT; Schema: app; Owner: moha
--

ALTER TABLE ONLY app.user_account ALTER COLUMN user_id SET DEFAULT nextval('app.user_account_user_id_seq'::regclass);


--
-- Data for Name: user_account; Type: TABLE DATA; Schema: app; Owner: moha
--

COPY app.user_account (user_id, email, password_hash, nickname, oauth_provider, provider_uid, show_my_rating, is_active, deleted_at, created_at, updated_at) FROM stdin;
2	himiz81@naver.com	\N	꼼꼼한매표소달인4889	GOOGLE	112495205266685177270	t	t	\N	2025-09-18 06:55:05.252466+00	2025-09-18 06:55:05.252466+00
3	mohatest@test.com	$2a$10$HEP9/DMsCv/HcCkDgdQSYuB2EGtCxtpEqDHtMzvamg9.hFgwteMz2	모하영화	LOCAL	\N	t	t	\N	2025-09-19 10:39:15.295741+00	2025-09-19 10:39:15.295741+00
4	user1@example.com	$2a$10$abcdefghijklmnopqrstuv1234567890abcdEF	유저일	LOCAL	\N	t	t	\N	2025-09-23 05:32:52.003237+00	2025-09-23 05:32:52.003237+00
5	user2@example.com	$2a$10$abcdefghijklmnopqrstuv1234567890abcdEF	유저이	LOCAL	\N	t	t	\N	2025-09-23 05:32:52.003237+00	2025-09-23 05:32:52.003237+00
6	user3@example.com	$2a$10$abcdefghijklmnopqrstuv1234567890abcdEF	유저삼	LOCAL	\N	t	t	\N	2025-09-23 05:32:52.003237+00	2025-09-23 05:32:52.003237+00
7	user4@example.com	$2a$10$abcdefghijklmnopqrstuv1234567890abcdEF	유저사	LOCAL	\N	t	t	\N	2025-09-23 05:32:52.003237+00	2025-09-23 05:32:52.003237+00
8	user5@example.com	$2a$10$abcdefghijklmnopqrstuv1234567890abcdEF	유저오	LOCAL	\N	t	t	\N	2025-09-23 05:32:52.003237+00	2025-09-23 05:32:52.003237+00
9	user6@example.com	$2a$10$abcdefghijklmnopqrstuv1234567890abcdEF	유저육	LOCAL	\N	t	t	\N	2025-09-23 05:32:52.003237+00	2025-09-23 05:32:52.003237+00
10	user7@example.com	$2a$10$abcdefghijklmnopqrstuv1234567890abcdEF	유저칠	LOCAL	\N	t	t	\N	2025-09-23 05:32:52.003237+00	2025-09-23 05:32:52.003237+00
11	user8@example.com	$2a$10$abcdefghijklmnopqrstuv1234567890abcdEF	유저팔	LOCAL	\N	t	t	\N	2025-09-23 05:32:52.003237+00	2025-09-23 05:32:52.003237+00
12	user9@example.com	$2a$10$abcdefghijklmnopqrstuv1234567890abcdEF	유저구	LOCAL	\N	t	t	\N	2025-09-23 05:32:52.003237+00	2025-09-23 05:32:52.003237+00
13	user10@example.com	$2a$10$abcdefghijklmnopqrstuv1234567890abcdEF	유저십	LOCAL	\N	t	t	\N	2025-09-23 05:32:52.003237+00	2025-09-23 05:32:52.003237+00
14	moha@test.com	$2a$10$HIJ8wTyQDSWl1ibeW.IaeOsIWc2lwhuqBi/fwzK81L7Xp7svjbAwK	rrrr	LOCAL	\N	t	t	\N	2025-09-23 06:07:52.064069+00	2025-09-23 06:07:52.064069+00
16	test@yoonmi.com	$2a$10$Du/6HGZIRdqBiujFNk35H.4DdS.BUlWqgnsoCehEvcKqLv8bGPc8K	서윤미	LOCAL	\N	t	t	\N	2025-09-23 06:25:04.286154+00	2025-09-23 06:25:04.286154+00
17	admin@naver.com	$2a$10$ihwft2eOHPNPivkqoVZz2esMJ1BcYrl4p0Uokn8Y5ZhjFVD5n1j5K	moha	LOCAL	\N	t	t	\N	2025-09-23 06:27:10.889887+00	2025-09-23 06:27:10.889887+00
18	test8@yoonmi.com	$2a$10$6fwpu3LGlxNHGzP/WC7od.LYBAqmzmfKSa1h1HnPLwqvO53DxiszO	서윤미8	LOCAL	\N	t	t	\N	2025-09-23 06:27:34.524132+00	2025-09-23 06:27:34.524132+00
19	moha@naver.com	$2a$10$XXu7nIZ509p26XE.nCHimuC8EkQmb95er5lY2tymBlBwwASo9wwE6	aaaa1234	LOCAL	\N	t	t	\N	2025-09-23 06:34:11.855477+00	2025-09-23 06:34:11.855477+00
20	test@test.com	$2a$10$z6EWvGhnNCNjzcAs3tIFM.XsAt/fbU95XyqcpZ0D4Ccg03cyWer9q	모하하	LOCAL	\N	t	t	\N	2025-09-23 06:38:01.471701+00	2025-09-23 06:38:01.471701+00
22	jjyu991018@naver.com	$2a$10$6BiWJcMeavVqjNAzj6NOWOUdRT41EtQeksqJm2LWBac3fmqpyFLOq	jjyu	LOCAL	\N	t	t	\N	2025-09-23 06:39:42.5781+00	2025-09-23 06:39:42.5781+00
23	user@test.com	$2a$10$Os0XKseXCOHo/juZEG8Pl.zqi5EZ.xXMVxNOZnJLsSgbrS1QAigEC	모하시네	LOCAL	\N	t	t	\N	2025-09-23 06:49:56.797642+00	2025-09-23 06:49:56.797642+00
24	test@naver.com	$2a$10$Xgu6vCDBgHEem30Nabodv.1LxV/SPwEHNODQsCTL9u.brY0a5osLa	모하모하	LOCAL	\N	t	t	\N	2025-09-23 07:21:38.441651+00	2025-09-23 07:21:38.441651+00
25	1234@test.com	$2a$10$LDY1UVVUFtjMuSr0/sCCTe.9t7lfrcswrIyhOXeV1yNwRze.xq9Ha	test	LOCAL	\N	t	t	\N	2025-09-23 07:24:49.575717+00	2025-09-23 07:24:49.575717+00
26	hi@test.com	$2a$10$lACVqdf0Q8EiiAyqT4mH8Otsr03C1Agns7z5wealt7jp9QjqskvbW	hihi	LOCAL	\N	t	t	\N	2025-09-23 07:38:56.489351+00	2025-09-23 07:38:56.489351+00
15	asdf@asdf.com	$2a$10$H6L4h/wpreCFdBcAXZTN7eo9dus/bNn17yTq95paBL/xhGY8sJeXu	호날두	LOCAL	\N	f	t	\N	2025-09-23 06:13:11.72585+00	2025-09-23 07:41:32.777891+00
27	user33@test.com	$2a$10$EikrhBOWa1/2ghCNWu1nsenjKDHT2cYpFf0dPRvfFSnO3U6HUGgze	유저삼삼	LOCAL	\N	t	t	\N	2025-09-23 07:56:12.008579+00	2025-09-23 07:56:12.008579+00
28	qwer@qwer.com	$2a$10$.E7b33.eH4ejFgBEFvneqOqHix9Q.qRJsDI58RndWhp7oFvQQ8qyi	호날두두	LOCAL	\N	t	t	\N	2025-09-23 08:27:44.873301+00	2025-09-23 08:27:44.873301+00
29	test9@yoonmi.com	$2a$10$jThG1ZtpanM.qC/Zgx/zduVmUQ745/hVxjct1P1AIWvsayyTRKdoy	서윤미9	LOCAL	\N	t	t	\N	2025-09-23 08:31:15.295092+00	2025-09-23 08:31:15.295092+00
30	tkrhktlqdjr1@gmail.com	\N	신중한시네필81	GOOGLE	108290461587844804555	t	t	\N	2025-09-23 08:52:19.262619+00	2025-09-23 08:52:19.262619+00
31	qkrwlgns156@naver.com	\N	심심한무비러버143	GOOGLE	116659671556317829166	t	t	\N	2025-09-23 08:52:25.283704+00	2025-09-23 08:52:25.283704+00
32	jhun156@jnu.ac.kr	$2a$10$cUV3AYFBidXM6ChoNUs.f.Onqgf1g14hHWrhRsJKBSVs68V4mGmyS	푸르지	LOCAL	\N	t	t	\N	2025-09-23 08:54:40.227739+00	2025-09-23 08:54:40.227739+00
33	ehgud123@gmail.com	$2a$10$jCNFzgYnEq/Vr9f/NVuGZ.PKtJT8i/WCHeCfgTvggp8T2YDXlCT8e	QA괴물나가신다	LOCAL	\N	t	t	\N	2025-09-23 08:55:15.765223+00	2025-09-23 08:55:15.765223+00
34	test@test.com11	$2a$10$mKBvVG9RpHROVJpQ4IPmNuucN7rdRWAojFOP1Z81nKmpsc7f6wIki	테스트트트	LOCAL	\N	t	t	\N	2025-09-23 08:55:21.763636+00	2025-09-23 08:55:21.763636+00
35	test1111@test.com	$2a$10$W0kwEDugS6fugZOszA85Vu7MopunT.Z5v7CmJMrhMVps.0tfrXRhy	hihihihi	LOCAL	\N	t	t	\N	2025-09-23 08:56:16.379269+00	2025-09-23 08:56:16.379269+00
36	bronzing4520@gmail.com	\N	솔직한배우지망생180	GOOGLE	113509346104199559335	t	t	\N	2025-09-23 08:57:10.131191+00	2025-09-23 08:57:10.131191+00
37	bronzing3412@naver.com	$2a$10$/enwSGM4KTI4c5ioJAMU.uEIDmjaB6eEdTqBOg1agWjzYgqOMhZQq	bronzing	LOCAL	\N	t	t	\N	2025-09-23 08:57:54.455168+00	2025-09-23 08:57:54.455168+00
38	hqwon99@gmail.com	\N	졸린매표소달인998	GOOGLE	113110245638844334738	t	t	\N	2025-09-23 08:58:45.606919+00	2025-09-23 08:58:45.606919+00
39	testcom@test.com	$2a$10$OczAwX13sD.HrT9WDVbg1OFL30ZsZuIo1ztXm02cZHEzUCW8ZIFxK	테스트	LOCAL	\N	t	t	\N	2025-09-23 08:59:39.760665+00	2025-09-23 08:59:39.760665+00
40	seoyoon@admin.com	$2a$10$Nt8tU.sR86DkJL7C.cb6WOuP.E9kwafqSIw47otBTPVtLKMAc9BoO	서윤미실사용	LOCAL	\N	t	t	\N	2025-09-23 09:20:08.221368+00	2025-09-23 09:20:08.221368+00
41	miseo0801@gmail.com	\N	꼼꼼한무비러버441	GOOGLE	102851810670046847165	t	t	\N	2025-09-23 09:44:53.066018+00	2025-09-23 09:44:53.066018+00
42	chl01991@naver.com	$2a$10$jY0U6u2ZjrPkSuruBQgw9.dRnYgByswlg00cB3iX9bT.AVm5d8KEi	열불딱지몬주	LOCAL	\N	t	t	\N	2025-09-23 12:30:51.418676+00	2025-09-23 12:30:51.418676+00
43	kth156100@gmail.com	\N	차분한배우지망생299	GOOGLE	112993234098626507415	t	t	\N	2025-09-23 12:46:39.882615+00	2025-09-23 12:46:39.882615+00
44	bblinging22@gmail.com	\N	졸린시네필141	GOOGLE	107526764227105012834	t	t	\N	2025-09-23 14:32:10.233426+00	2025-09-23 14:32:10.233426+00
45	msk5432@naver.com	$2a$10$v0rg1PhFdnzDEfNyNa3NeehoRIyosXtMg91LFGR39nNYiROXqfhMi	허브팝콘	LOCAL	\N	t	t	\N	2025-09-23 16:01:42.290774+00	2025-09-23 16:01:42.290774+00
46	my1995@naver.com	$2a$10$elU7paiwvI247K17seNUhOwyfmVppOXS8hQLGuaNcT2s4hDdZi66u	원퍼팅만	LOCAL	\N	t	t	\N	2025-09-23 23:47:44.593977+00	2025-09-23 23:47:44.593977+00
47	bmj426@gmail.com	\N	차분한배우지망생7496	GOOGLE	108113968550148054580	t	t	\N	2025-09-23 23:53:45.440835+00	2025-09-23 23:53:45.440835+00
48	mingzus2@gmail.com	\N	솔직한배우지망생7931	GOOGLE	102020533006741861939	t	t	\N	2025-09-24 00:02:54.418909+00	2025-09-24 00:02:54.418909+00
49	minju@test.com	$2a$10$veRewgmseS8LRAwxn/eK7efwh0J3B0HQEfTVT9RQ.Dmb.HAirMxD.	minju	LOCAL	\N	t	t	\N	2025-09-24 00:04:03.153786+00	2025-09-24 00:04:03.153786+00
50	osrosr888@ewhain.net	\N	열정적인배우지망생72	GOOGLE	100624743435057078200	t	t	\N	2025-09-24 00:09:14.588058+00	2025-09-24 00:09:14.588058+00
51	osrosr888@naver.com	$2a$10$95SKsSyTEMG..9pARq3ilux6WuI60cDVBO.95hF2m8gh.Z6Dw4xIa	eachother	LOCAL	\N	t	t	\N	2025-09-24 00:10:27.993298+00	2025-09-24 00:10:27.993298+00
52	testtest@test.com	$2a$10$U1kXfxl0OnsMTPGzQbyYj.atVlTDQldlA/k28s6VCsbcV8RWfhoVC	testaccount	LOCAL	\N	t	t	\N	2025-09-24 00:12:00.514293+00	2025-09-24 00:12:00.514293+00
53	spotydol7@gmail.com	\N	호기심많은배우지망생62	GOOGLE	116987853014373012016	t	t	\N	2025-09-24 00:39:21.037822+00	2025-09-24 00:39:21.037822+00
54	wnsgur9578@gnu.ac.kr	\N	재치있는매표소달인91	GOOGLE	113134177206849357137	t	t	\N	2025-09-24 00:40:10.739456+00	2025-09-24 00:40:10.739456+00
55	icandol007@naver.com	$2a$10$6qUJM8TnnXrMj5gAKulFsOfxyz9FrqE.cv3Laoi9.lfMmh0uw5uq.	구글로그인	LOCAL	\N	t	t	\N	2025-09-24 00:40:13.944338+00	2025-09-24 00:40:13.944338+00
56	123123@123123.com	$2a$10$mSSvuey.VOsPjrnjV0UN3uHmIeRyUPaSkSEt.43LF7xqnjLg82MO.	123123123	LOCAL	\N	t	t	\N	2025-09-24 00:57:04.842158+00	2025-09-24 00:57:04.842158+00
57	jjyu991018@gmail.com	\N	심심한감독꿈나무8157	GOOGLE	106522335828760794669	t	t	\N	2025-09-24 01:20:56.734175+00	2025-09-24 01:20:56.734175+00
58	fogy431@gmail.com	\N	발랄한관객2453	GOOGLE	114704824610528681816	t	t	\N	2025-09-24 02:03:51.119954+00	2025-09-24 02:03:51.119954+00
59	user@example.com	$2a$10$n4lwRQq8DC5k4y5AscD7iu/y63POxQpb1ojvJtwYrcEyBINodSMW6	모모하하	LOCAL	\N	t	t	\N	2025-09-24 03:30:02.719996+00	2025-09-24 03:30:02.719996+00
60	test2@yoonmi.com	$2a$10$nRc96Fhp4IXA0rvGEs08j.jq/FG5k0qp5TLPZ2yfxhEzqDBo/ULU.	서윤미레이팅바	LOCAL	\N	t	t	\N	2025-09-24 03:32:25.835143+00	2025-09-24 03:32:25.835143+00
61	momo@test.com	$2a$10$IFqm8i0oOMAw05eY9n0XNe5ItebazjTPTYQhji1VhksZzRz/ir64e	momo	LOCAL	\N	t	t	\N	2025-09-24 03:39:41.761532+00	2025-09-24 03:39:41.761532+00
62	wendy991018@test.com	$2a$10$VQAy4wCUoUGlLMdP3EQ.8.UiWcY8EYef9e.QzgA8exne2fG6vql.y	문지후	LOCAL	\N	t	t	\N	2025-09-24 03:46:38.718579+00	2025-09-24 03:46:38.718579+00
63	test4@yoonmi.com	$2a$10$LGKWSAISviI/VTRJHzYKp.FHbnbBQfejF3fpkFiO3lpUt.AD5GrXu	서윤미온보딩만	LOCAL	\N	t	t	\N	2025-09-24 03:50:59.125725+00	2025-09-24 03:50:59.125725+00
64	zizonmoha123@gmail.com	\N	차분한관객15	GOOGLE	100314661598635125784	t	t	\N	2025-09-24 03:52:08.409457+00	2025-09-24 03:52:08.409457+00
65	ofolnid@gmail.com	\N	느긋한배우지망생146	GOOGLE	114426223298358500923	t	t	\N	2025-09-24 03:52:58.550998+00	2025-09-24 03:52:58.550998+00
67	tbxkdls19@gmail.com	\N	꼼꼼한무비러버33	GOOGLE	116190223859096567982	t	t	\N	2025-09-24 03:53:47.65274+00	2025-09-24 03:53:47.65274+00
68	test3@yoonmi.com	$2a$10$9sB0UYVnbT7mH..WEQi1.eSdifQN1LESpJoRaCSHdZro7gQzopxzm	서윤미온보딩	LOCAL	\N	t	t	\N	2025-09-24 03:58:21.313986+00	2025-09-24 03:58:21.313986+00
69	jhyunpark0729@gmail.com	\N	신중한감독꿈나무95	GOOGLE	118092921030483539608	t	t	\N	2025-09-24 05:02:14.130494+00	2025-09-24 05:02:14.130494+00
70	yytbtb@gmail.com	$2a$10$K8HJIcmqQa6v72s680gnqOxBwtJrYBebResk0Cawi5E8BV1z4oMBK	숨은떡밥탐정	LOCAL	\N	t	t	\N	2025-09-24 08:11:26.971538+00	2025-09-24 08:11:26.971538+00
71	conseyolee@gmail.com	\N	발랄한영화광33	GOOGLE	108724684615257863719	t	t	\N	2025-09-24 08:31:34.85115+00	2025-09-24 08:31:34.85115+00
72	mohaa@test.com	$2a$10$AO0x5f2roVDb.gcRtiKkfO3yTSnc5a8pypcBO1Kl2aae6D6qCKTMG	모하하하테	LOCAL	\N	t	t	\N	2025-09-24 08:37:55.588173+00	2025-09-24 08:37:55.588173+00
73	janetjsyang@gmail.com	\N	배고파요팝콘주세요	GOOGLE	106647831139976789996	t	t	\N	2025-09-24 09:09:38.850804+00	2025-09-24 11:50:15.674864+00
76	mohauser@test.com	$2a$10$IaXUbGp5T/BsOExiP6BiDeii7hciMdaNV/NSudfx2yoZM5lbsk4Ti	차분한배우지망생2276	LOCAL	\N	t	t	\N	2025-09-25 00:28:03.141556+00	2025-09-25 00:28:03.141556+00
74	testmoha@test.com	$2a$10$W8nIrR3rgerG87b6PqkV.OU9pYl2y2MKPWCHJDs3salz4nUosm7TS	열정적인팝콘마니아531	LOCAL	\N	t	t	\N	2025-09-25 00:18:42.251594+00	2025-09-25 00:31:51.025821+00
75	testmoha2@test.com	$2a$10$nsfgPnYettQW6LjhNQUlQuNnsr6ghIduVdWnDHb/spvfTLSYQIFza	꼼꼼한감독꿈나무450	LOCAL	\N	t	t	\N	2025-09-25 00:24:21.461013+00	2025-09-25 00:32:45.498322+00
77	test@test.comm	$2a$10$AMo3pWoBEm9f2te/oy8UZulhf6Z8RGuOfJu15uh/zdj0J5FPYwLEC	모하테스트	LOCAL	\N	t	t	\N	2025-09-25 06:47:37.653122+00	2025-09-25 06:47:37.653122+00
78	moha@admin.com	$2a$10$K9ecVwAO4CC6syLOFv4KseLEjQhNL.qyQBSfCXAQ6v4pJxYntQ4Wm	mohahah	LOCAL	\N	t	t	\N	2025-09-25 06:48:59.949814+00	2025-09-25 06:48:59.949814+00
80	svlmin77@gmail.com	\N	발랄한엔딩수집가970	GOOGLE	117620827675164043662	t	t	\N	2025-09-25 06:58:02.71663+00	2025-09-25 06:58:02.71663+00
81	pwnstj1819@gmail.com	$2a$10$hWq8TRuJ7JbWatw8vJelTuCm4W6RK9FlfuAWls9jBku/ccr1gJxTi	준동	LOCAL	\N	t	t	\N	2025-09-26 01:43:57.174979+00	2025-09-26 01:43:57.174979+00
82	master@apple.com	$2a$10$5/wHPyicijBaQNWjJ/zZFe2nZN16zXlDPPNcOBzoIyGINr7.yunpK	심심한관객29	LOCAL	\N	t	t	\N	2025-09-26 03:45:32.999516+00	2025-09-26 03:45:32.999516+00
83	gumigumi621@gmail.com	\N	재치있는관객942	GOOGLE	116008379029324296262	t	t	\N	2025-09-26 03:56:52.07873+00	2025-09-26 03:56:52.07873+00
84	momo11@test.com	$2a$10$3sokxnV6pRu/H5h0XKAeTO/xQcTUuiUDiA27Gpob62TzH136VZrpW	발랄한무비러버553	LOCAL	\N	t	t	\N	2025-09-26 04:10:03.922634+00	2025-09-26 04:10:03.922634+00
85	alwlsdlqslek3@gmail.com	\N	상냥한팝콘마니아681	GOOGLE	116437036920878091058	t	t	\N	2025-09-26 05:39:30.273003+00	2025-09-26 05:39:30.273003+00
86	mmo@mm.com	$2a$10$4G.Acfmgv3wPZQ1ezCTKeemAFDv3ILlI5MasXAXCEuVH7mklio3sm	상냥한무비러버163	LOCAL	\N	t	t	\N	2025-09-26 05:50:01.262794+00	2025-09-26 05:50:01.262794+00
87	mohatesttest@moha.com	$2a$10$8BZmziV4Yjul9fS4T27lYuJsnbFJRKs8vq789b2//VhWNt1NXVlsG	재치있는매표소달인316	LOCAL	\N	t	t	\N	2025-09-26 05:53:24.730683+00	2025-09-26 05:53:24.730683+00
88	123@123.com	$2a$10$ekzBKuryklsWbIVPjlCJnO9OsgqPDU9PigeUADfndzuRq6EGMO6BO	신중한관객4634	LOCAL	\N	t	t	\N	2025-09-26 05:59:02.398302+00	2025-09-26 05:59:02.398302+00
89	wendy19991018@gmail.com	\N	느긋한관객201	GOOGLE	115750463208698220875	t	t	\N	2025-09-26 09:00:20.999952+00	2025-09-26 09:00:20.999952+00
90	opposingmoha@test.com	$2a$10$xJ1pIukb3wx.gYh2ylkFnuGAcKoXvDRnHim1.jmWGtJ5EaqUV/w9W	발랄한무비러버2787	LOCAL	\N	t	t	\N	2025-09-26 09:42:49.893171+00	2025-09-26 09:42:49.893171+00
91	hyjung@naver.com	$2a$10$vuk5OwMQ.AUX7c8AimO/Y.MkR3931.IKTaN4KWNmxZLXkeoQFpnsy	Copeni	LOCAL	\N	t	t	\N	2025-09-27 00:16:19.140275+00	2025-09-27 00:16:19.140275+00
\.


--
-- Name: user_account_user_id_seq; Type: SEQUENCE SET; Schema: app; Owner: moha
--

SELECT pg_catalog.setval('app.user_account_user_id_seq', 91, true);


--
-- Name: user_account uq_user_email; Type: CONSTRAINT; Schema: app; Owner: moha
--

ALTER TABLE ONLY app.user_account
    ADD CONSTRAINT uq_user_email UNIQUE (email);


--
-- Name: user_account uq_user_nickname; Type: CONSTRAINT; Schema: app; Owner: moha
--

ALTER TABLE ONLY app.user_account
    ADD CONSTRAINT uq_user_nickname UNIQUE (nickname);


--
-- Name: user_account user_account_pkey; Type: CONSTRAINT; Schema: app; Owner: moha
--

ALTER TABLE ONLY app.user_account
    ADD CONSTRAINT user_account_pkey PRIMARY KEY (user_id);


--
-- Name: ux_user_active_email; Type: INDEX; Schema: app; Owner: moha
--

CREATE UNIQUE INDEX ux_user_active_email ON app.user_account USING btree (lower((email)::text)) WHERE (is_active = true);


--
-- Name: ux_user_active_nickname; Type: INDEX; Schema: app; Owner: moha
--

CREATE UNIQUE INDEX ux_user_active_nickname ON app.user_account USING btree (lower((nickname)::text)) WHERE (is_active = true);


--
-- Name: user_account trg_user_genre_defaults; Type: TRIGGER; Schema: app; Owner: moha
--

CREATE TRIGGER trg_user_genre_defaults AFTER INSERT ON app.user_account FOR EACH ROW EXECUTE FUNCTION app.init_user_genre();


--
-- PostgreSQL database dump complete
--

