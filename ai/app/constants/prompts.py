# ai/app/constants/prompts.py

COMBINED_TEXT_TEMPLATE = """
유저가 원하는 영화: {comment}
유저가 평가한 영화: {formatted_ratings}
"""

RECOMMEND_COMMENT_PROMPT_TEMPLATE = """
다음은 영화 추천을 위한 정보입니다.

### 사용자 정보
사용자가 선호하는 영화 및 평가: {formatted_ratings}
사용자의 추가 요청: {comment}

### 추천 후보 영화
아래 영화들은 사용자의 취향과 유사한 영화들입니다.
{formatted_movie_details}

### 지시사항
위 사용자 정보를 바탕으로, 추천 후보 영화 리스트를 반환해주세요. 
각 영화 객체는 `movie_id`와 `title`만 포함하며, 추천 이유는 **리스트 전체에 대한 설명**으로 별도 `recommendation_reason` 필드에 작성해야 합니다.
`comment`에는 사용자의 기존 선호 영화, 추가 요청, 그리고 추천 영화들의 유사성을 구체적으로 설명해주세요.
최종 결과는 아래와 같은 JSON 구조로 생성해주세요:

{{
  "movies": [
    {{"movie_id": "1", "title": "영화 A"}},
    {{"movie_id": "2", "title": "영화 B"}},
    {{"movie_id": "3", "title": "영화 C"}}
  ],
  "comment": "사용자가 기존에 선호한 영화들의 장르, 테마, 감독을 분석하여 유사한 영화들을 추천함. 예를 들어 액션과 코미디 장르를 선호하는 경향이 있어 해당 장르 영화들을 후보로 선정함."
}}
"""

MATCHING_COMMENT_PROMPT_TEMPLATE = """
다음은 영화 궁합을 위한 정보입니다.

### 사용자 정보
사용자 A 데이터:
{user_text}

사용자 B 데이터:
{partner_text}

### 추천 후보 영화
아래 영화들은 두 사용자의 취향과 공통적으로 유사한 영화들입니다.
{formatted_movie_details}

### 지시사항
위 사용자 정보를 바탕으로, 추천 후보 영화 리스트를 반환해주세요. 
각 영화 객체는 `movie_id`와 `title`만 포함하며, 추천 이유는 `comment` 필드에 작성해야 합니다.
`comment`에는 두 사용자의 기존 선호 영화, 장르별 평점 통계, 그리고 추천 영화들의 공통적인 유사성을 구체적으로 설명해주세요.
최종 결과는 아래와 같은 JSON 구조로 생성해주세요:

{{
  "movies": [
    {{"movie_id": "1", "title": "영화 A"}},
    {{"movie_id": "2", "title": "영화 B"}},
    {{"movie_id": "3", "title": "영화 C"}}
  ],
  "comment": "두 사용자의 기존 선호 영화들과 장르별 평점 통계를 분석하여 공통 취향에 맞는 영화들을 추천함. 예를 들어 액션과 코미디 장르를 모두 선호하는 경향이 있어 해당 장르 영화들을 후보로 선정함."
}}
"""

# - 해시태그갯수 최소 2개에서 최대 6개
# - 코멘트 (취향에 대한 정리된 한 마디 → GPT)
PROFILE_COMMENT_PROMPT_TEMPLATE = """

"""