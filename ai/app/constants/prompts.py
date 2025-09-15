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
위 사용자 정보를 바탕으로, 추천 후보 영화 각각을 왜 추천했는지 **구체적인 이유**를 JSON 배열로 생성해주세요.
각 객체는 `movie_id`, `title`, `recommendations`을 포함해야 합니다. 특히, `recommendations`에는 사용자의 **기존 선호 영화나 추가 요청**과 **추천 영화**의 어떤 점이 유사한지 설명해야 합니다.
"""