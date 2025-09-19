# ai/app/services/utils/formatting.py

from typing import List
from app.schemas.user_schemas import UserRating, UserRatingAgg, UserProfile, UserRatingDistribution
from app.schemas.movie_schemas import MovieSimple, MovieRecommendation, MovieTogetherLiked


def format_user_ratings(ratings_data: List[UserRating]) -> str:
    """
    사용자 평점 데이터를 텍스트로 포매팅합니다.
    영화 제목과 장르 정보를 포함합니다.
    """
    if not ratings_data:
        return "평점 데이터가 없습니다."
    
    formatted_ratings = []
    for rating_info in ratings_data:
        movie_id = rating_info.tmdb_movie_id
        rating_score = rating_info.rating
        movie_title = rating_info.movie_title
        genres = ", ".join(rating_info.genres) if rating_info.genres else "장르 정보 없음"
        
        formatted_ratings.append(
            f"영화: {movie_title} (ID: {movie_id}), 평점: {rating_score}, 장르: {genres}"
        )
        
    return "사용자 평점 데이터:\n" + "\n".join(formatted_ratings)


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


def format_user_ratings_distribution(rating_distribution: UserRatingDistribution) -> str:
    """
    사용자 레이팅 분포를 텍스트로 포맷팅합니다.
    """
    rating_distribution_formatted = []
    for rating_info in rating_distribution:
        rating = rating_info.rating
        count = rating_info.count
        rating_distribution_formatted.append(f"레이팅: {rating}, 개수: {count}")
    rating_distribution_formatted = "\n".join(rating_distribution_formatted)
    return f"사용자 레이팅 분포:\n{rating_distribution_formatted}"
