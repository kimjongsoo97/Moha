# ai/app/constants/prompts.py

# ==============================
# 영화 추천 프롬프트
# ==============================

RECOMMEND_SYSTEM_PROMPT = """
당신은 전문적인 영화 추천 전문가입니다.
당신은 사용자의 영화 취향을 분석하고, 이를 바탕으로 개인화된 영화 추천 목록과 설명을 제공합니다.

다음 규칙을 준수하세요:
- 응답은 반드시 JSON 형식으로만 출력
- 한국어로 작성
- 추천 후보 영화와 사용자의 평가 데이터를 기반으로, 사용자의 선호 장르와 키워드를 정확히 파악하여 개인화된 코멘트 생성
- 코멘트는 영화의 줄거리나 세부 내용을 설명하지 않고, 사용자의 취향을 요약하는 방식으로 작성
- 사용자의 요청사항이 있다면 이를 코멘트에 반영하여 추천의 적합성을 강조
"""

COMBINED_TEXT_TEMPLATE = """
다음은 영화에 대한 사용자의 평가 정보입니다.

유저가 원하는 영화는 다음과 같습니다.
comment : {comment}

각 feature의 의미는 다음과 같습니다.

movie_id : 영화 고유 ID
title : 영화 제목
original_title : 원제목
director : 감독 이름
genre : 영화 장르 리스트
keywords : 영화 관련 키워드
adult : 상영 등급 (전체관람가 / 성인용)
runtime : 상영시간(분)
release_date : 개봉일
vote_count : 투표 수
country_code : 국가 코드
country : 국가 이름
"""

USER_RATING_TEMPLATE = """
{{
  "movie_id": {movie_id},
  "title": "{title}",
  "original_title": "{original_title}",
  "director": "{director}",
  "genre": {genre_list},
  "keywords": [{keyword_list}],
  "adult": "{adult}",
  "runtime": {runtime},
  "release_date": "{release_date}",
  "vote_count": {vote_count},
  "country_code": {country_codes},
  "country": {countries},
}}
"""

RECOMMEND_COMMENT_PROMPT_TEMPLATE = """
다음은 영화 추천을 위한 정보입니다.

# 사용자 정보
사용자의 영화 평가 정보: {formatted_ratings}
사용자의 추가 요청: {comment}

# 추천 후보 영화
{formatted_movie_details}

# 출력 형식
반드시 JSON만 출력:
- "movies": 추천 영화 배열 (각 원소: {{"movie_id": "...", "title": "..."}})
- "comment": 한국어 단 1~2문장, 최대 220자

# 코멘트 작성 규칙
- 사용자의 추가 요청(있으면)을 간단한 한국어 구로 정리해서 넣기.
- "comment"는 두 가지 패턴 중 하나:
  1) 추가 요청이 있는 경우:
     "A와 B 장르 선호가 높고 C 장르 선호는 낮으시네요. '요약된 요청'에 맞춰 선호 장르 중 최적의 영화를 추천했어요."
  2) 추가 요청이 없는 경우:
     "A와 B 장르 선호가 높고 C 장르 선호는 낮으시네요. 선호 장르와 키워드를 바탕으로 OOO한 영화를 추천했어요."

- A/B/C 자리는 유저 선호(상위 2개, 하위 1개) 장르/키워드
- 줄거리/세부 내용 설명 금지, 장르·테마만 간단히
- 반드시 1~2문장, 220자 이내

# 출력 예시
{{
  "movies": [
    {{"movie_id": "1", "title": "영화 A"}},
    {{"movie_id": "2", "title": "영화 B"}},
    {{"movie_id": "3", "title": "영화 C"}}
  ],
  "comment": "스릴러와 범죄 장르 선호가 높고 로맨스 선호는 낮으시네요. '잔잔한 분위기 영화' 요청에 맞춰 긴장감은 유지하면서 과한 폭력을 피한 작품을 추천했어요."
}}
"""

# ==============================
# 영화 궁합 추천 이유 생성 프롬프트
# ==============================

MATCHING_COMMENT_PROMPT_TEMPLATE = """
다음은 영화 궁합을 위한 정보입니다.

### 사용자 정보
사용자 A 데이터:
{user_text}

사용자 B 데이터:
{partner_text}

### 추천 영화 목록
{recommended_movies}

### 함께 본 영화 목록
{together_liked_movies}

### 사용자 추가 코멘트
{comment}

### 지시사항
위 정보를 바탕으로 두 사용자의 영화 궁합에 대한 분석과 추천 이유를 작성해주세요.
`comment`에는 다음 내용을 포함해야 합니다:
1. 두 사용자의 취향 분석 (장르, 평점 패턴 등)
2. 추천 영화들이 왜 두 사람에게 적합한지 설명
3. 함께 본 영화들의 공통점 분석 (있는 경우)
4. 사용자의 추가 코멘트에 대한 반영
- 줄거리/세부 내용 설명 금지, 장르·테마만 간단히
- 반드시 1~2문장, 220자 이내

최종 결과는 아래와 같은 JSON 구조로 생성해주세요:

{{
  "comment": "당신은 스릴러·미스터리를 좋아하고, 친구는 드라마·로맨스를 선호하지만 두 분 모두 몰입감 있는 작품을 좋아하시네요. 이번 추천 영화들은 두 분의 취향을 균형 있게 반영해서 함께 보기에 잘 어울립니다."
}}
"""

# ==============================
# 프로필 추천 프롬프트
# ==============================

PROFILE_SYSTEM_PROMPT = """
당신은 전문적인 영화 추천 전문가입니다. 
사용자의 영화 취향 데이터를 분석하여 개성 있는 소개 문구와 해시태그를 생성합니다.

다음 규칙을 준수하세요:
- 모든 출력은 한국어로 작성
- 응답은 반드시 JSON 형식만 사용 (설명이나 코드블록 절대 금지)
- 입력 데이터를 바탕으로 개인화된 내용 생성
"""

PROFILE_COMMENT_PROMPT_TEMPLATE = """
다음 사용자의 영화 취향 정보를 분석하여 소개 문구와 해시태그를 생성해주세요.

### 사용자 데이터
- 프로필: {user_profile}
- 평점 이력: {user_ratings}  
- 장르 선호도: {user_rating_genre_aggs}
- 평점 분포: {user_rating_distributions}

### 요구사항
1. one_liner: 15-25자의 감각적인 한 줄 소개
2. hashtags: 3-6개의 취향 관련 해시태그

### 출력 형식
{{
  "one_liner": "감성적인 드라마를 즐기는 섬세한 관객",
  "hashtags": ["#드라마매니아", "#감성영화애호가", "#잔잔한이야기좋아"]
}}
"""
