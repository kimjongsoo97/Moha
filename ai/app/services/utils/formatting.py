# ai/app/services/utils/formatting.py

from typing import List
from app.schemas.user_schemas import UserRating, UserRatingAgg, UserProfile, UserRatingDistribution
from app.schemas.movie_schemas import MovieSimple, MovieRecommendation, MovieTogetherLiked
from app.constants.prompts import COMBINED_TEXT_TEMPLATE, USER_RATING_TEMPLATE

def format_user_ratings_embedding(comment: str, ratings_data: List[UserRating]) -> str:
    """
    사용자 평점 데이터를 임베딩용 텍스트로 포맷팅합니다.
    """
    
    combined_text = COMBINED_TEXT_TEMPLATE.format(comment=comment)
    for i in range(min(2, len(ratings_data))):
        user_rating_template = USER_RATING_TEMPLATE.format(movie_id=ratings_data[i].movie_id,
                                                           title=ratings_data[i].title,
                                                           original_title=ratings_data[i].original_title,
                                                           director=ratings_data[i].director,
                                                           genre_list=ratings_data[i].genre_cache,
                                                           keyword_list=ratings_data[i].keywords,
                                                           adult=ratings_data[i].adult,
                                                           runtime=ratings_data[i].runtime,
                                                           release_date=ratings_data[i].release_date,
                                                           vote_count=ratings_data[i].vote_count,
                                                           country_codes=ratings_data[i].origin_country,
                                                           countries=ratings_data[i].origin_country)
        combined_text += "\n" + user_rating_template
    return combined_text
    
def format_user_ratings(ratings_data: List[UserRating]) -> str:
    """
    사용자 평점 데이터를 텍스트로 포매팅합니다.
    요청 형식에 맞춰 컬럼 설명 헤더와 함께, 사용자의 영화 평가를 기술합니다.
    """
    if not ratings_data:
        return "평점 데이터가 없습니다."

    header = (
        "다음은 영화에 대한 사용자의 평가 정보입니다.\n\n"
        "영화의 feature가 의미하는 바는 다음과 같습니다.\n\n"
        "movie_id : 영화 고유 ID\n"
        "title : 영화 제목\n"
        "original_title : 원제목\n"
        "director : 감독 이름\n"
        "genre : 영화 장르 리스트\n"
        "keywords : 영화 관련 키워드\n"
        "adult : 상영 등급 (전체관람가 / 성인용)\n"
        "runtime : 상영시간(분)\n"
        "release_date : 개봉일\n"
        "vote_count : 투표 수\n"
        "country_code : 국가 코드\n"
        "country : 국가 이름\n"
        "overview : 영화 줄거리\n\n"
        "다음은 사용자의 영화에 대한 평가입니다.\n"
    )

    formatted_ratings: List[str] = []
    for r in ratings_data:
        genres = ", ".join(r.genre_cache) if r.genre_cache else "장르 정보 없음"
        keywords = ", ".join(r.keywords) if r.keywords else "키워드 없음"
        countries = ", ".join(r.origin_country) if r.origin_country else "국가 정보 없음"
        age = "성인용" if r.adult else "전체관람가"
        runtime = f"{r.runtime}분" if r.runtime else "러닝타임 정보 없음"
        date_str = r.release_date.isoformat() if r.release_date else "정보없음"

        line = (
            f"[#{r.movie_id}] {r.title} | 원제: {r.original_title} | 감독: {r.director or '정보없음'} | "
            f"장르: {genres} | 키워드: {keywords} | 등급: {age} | 러닝타임: {runtime} | "
            f"개봉일: {date_str} | 국가: {countries} | 내평점: {r.rating}"
        )
        formatted_ratings.append(line)

    return header + "\n".join(formatted_ratings)


def format_user_rating_aggs(ratings_agg_data: List[UserRatingAgg]) -> str:
    """
    사용자 장르별 평점 통계 데이터를 텍스트로 포매팅합니다.
    """
    if not ratings_agg_data:
        return "장르별 평점 통계가 없습니다."
    
    formatted_aggs = []
    for agg_info in ratings_agg_data:
        genre_name = agg_info.genre_name
        avg_rating = agg_info.avg_rating
        count = agg_info.count
        formatted_aggs.append(f"장르: {genre_name}, 평균 평점: {avg_rating:.1f}, 평점 개수: {count}")
        
    return "사용자 장르별 평점 통계:\n" + "\n".join(formatted_aggs)


def format_recommended_movies(movies: List[MovieRecommendation]) -> str:
    """
    추천 영화 목록을 텍스트로 포맷팅합니다.
    """
    if not movies:
        return "추천 영화가 없습니다."
    
    formatted_movies = []
    for movie in movies:
        formatted_movies.append(f"영화 ID: {movie.movie_id}, 제목: {movie.title}")
    
    return "추천 영화 목록:\n" + "\n".join(formatted_movies)


def format_together_liked_movies(movies: List[MovieTogetherLiked]) -> str:
    """
    함께 본 영화 목록을 텍스트로 포맷팅합니다.
    """
    if not movies:
        return "함께 본 영화가 없습니다."
    
    formatted_movies = []
    for movie in movies:
        formatted_movies.append(f"영화 ID: {movie.movie_id}, 제목: {movie.title}")
    
    return "함께 본 영화 목록:\n" + "\n".join(formatted_movies)


def format_movie_details(movies_data: List[MovieSimple]) -> str:
    """
    영화 상세 정보를 텍스트로 포맷팅합니다.
    """
    if not movies_data:
        return "영화 정보가 없습니다."
    
    formatted_movies = []
    for movie in movies_data:
        movie_title = movie.movie_title
        movie_wishlisted = movie.wishlisted
        movie_watched = movie.watched
        formatted_movies.append(f"영화 제목: {movie_title}, 위시리스트 여부: {movie_wishlisted}, 시청 여부: {movie_watched}")
    
    return "유사한 영화의 상세 정보:\n" + "\n".join(formatted_movies)


def format_user_profile(user_profile: UserProfile) -> str:
    """
    사용자 프로필 정보를 텍스트로 포맷팅합니다.
    """
    import json
    
    user_profile_formatted = []
    user_profile_formatted.append(f"온보딩 타입: {user_profile.onboarding_type}\n")
    user_profile_formatted.append(f"한줄 소개: {user_profile.one_liner}\n")
    hashtags_json = json.dumps(user_profile.hashtags or {}, ensure_ascii=False, sort_keys=True)
    user_profile_formatted.append(f"해시태그(JSON): {hashtags_json}\n")
    user_profile_formatted = "\n".join(user_profile_formatted)
    return f"사용자 프로필 정보:\n{user_profile_formatted}"


def format_user_ratings_distribution(rating_distribution: List[UserRatingDistribution]) -> str:
    """
    사용자 레이팅 분포를 텍스트로 포맷팅합니다.
    """
    lines: List[str] = []
    for rd in rating_distribution:
        lines.append(f"레이팅: {rd.rating}, 개수: {rd.count}")
    return "사용자 레이팅 분포:\n" + "\n".join(lines)
