package com.server.moha.movies.service;

import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.common.service.ImageUrlService;
import com.server.moha.movies.dto.*;
import com.server.moha.movies.entity.Genre;
import com.server.moha.movies.entity.Movie; // Movie 엔티티 import 필요
import com.server.moha.movies.repository.MovieRepository;
import com.server.moha.ratings.entity.UserRatingId;
import com.server.moha.ratings.repository.UserRatingRepository;
import com.server.moha.wishlist.entity.WishlistId;
import com.server.moha.wishlist.repository.WishlistRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.OffsetDateTime;
import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
@Slf4j
@RequiredArgsConstructor
public class MovieService {

    private final MovieRepository movieRepository;
//    private final GenreRepository genreRepository;
    private final ImageUrlService imageUrlService;
    private final UserRatingRepository userRatingRepository;
    private final WishlistRepository wishlistRepository;
    //한번에 몇개씩 보내줄 지는 추후 변경 가능 우선은 20개
    private static final int FIXED_PAGE_SIZE = 20;
    //검색 키워드 최소 단위
    private static final int MIN_SEARCH_LENGTH = 2;

    // 랜덤하게 뿌려주는 리스트 (비로그인 기준)
    @Transactional(readOnly = true)
    public Page<MovieListDTO> getAllMovies(int page) {
        Pageable pageable = PageRequest.of(page, FIXED_PAGE_SIZE);
        // 랜덤 영화 목록을 바로 가져옴
        Page<Movie> movies = movieRepository.findRandomMovies(pageable);
        // DTO 변환
        List<MovieListDTO> movieDTOs = movies.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
        // Page<MovieListDTO> 로 반환
        return new PageImpl<>(movieDTOs, pageable, movies.getTotalElements());
    }

    // DTO 변환 - 리스트
    private MovieListDTO convertToDTO(Movie movie) {
        MovieListDTO dto = new MovieListDTO();
        dto.setMovieId(movie.getMovieId());         // 내부 PK
        dto.setTitle(movie.getTitle());
        dto.setOriginalTitle(movie.getOriginalTitle());
        dto.setPosterPath(imageUrlService.poster(movie.getPosterPath()));
        dto.setReleaseDate(movie.getReleaseDate());
        dto.setCountries(movie.getCountries());
        dto.setGenres(movie.getGenreCache() != null ? movie.getGenreCache() : new String[0]);
        return dto;
    }



    @Transactional(readOnly = true)
    public Page<MovieListForUserDTO> getRandomMoviesForUser(Long userId, int page) {
        Pageable pageable = PageRequest.of(page, FIXED_PAGE_SIZE);

        // 유저가 평가하지 않은 랜덤 영화들
        Page<Movie> movies = movieRepository.findRandomUnratedMoviesForUser(userId, pageable);

        // 유저 위시리스트 영화 ID들
        Set<Long> wishlistedMovieIds = wishlistRepository.findMovieIdsByUserId(userId);

        // DTO 변환
        List<MovieListForUserDTO> movieDTOs = movies.stream()
                .map(movie -> new MovieListForUserDTO(
                        movie.getMovieId(),
                        movie.getTitle(),
                        movie.getOriginalTitle(),
                        movie.getAdult(),
                        movie.getReleaseDate(),
                        movie.getCountries(),
                        imageUrlService.poster(movie.getPosterPath()),
                        movie.getGenreCache(),
                        null, // myRating은 로그인 랜덤 조회에서는 항상 null
                        wishlistedMovieIds.contains(movie.getMovieId()) // 위시리스트 포함 여부
                ))
                .toList();

        return new PageImpl<>(movieDTOs, pageable, movies.getTotalElements());
    }




    // 영화 상세 정보 조회 (장르 포함)
    // 비회원 기준
    @Transactional(readOnly = true)
    public MovieDetailDTO getMovieDetail(Long movieId) {
        Movie movie = movieRepository.findByMovieId(movieId)
                .orElseThrow(() -> new CustomException(ErrorCode.MOVIE_NOT_FOUND));

        // 먼저 기본 DTO 생성
        MovieDetailDTO dto = convertToDetailDTO(movie);

        // 유사한 영화 추가 (상위 10개)
        try {
            List<Object[]> similarMoviesRaw =
                    movieRepository.findTop10SimilarMoviesNative(movieId);

            // Object[] 결과를 SimilarMovieDto로 변환
            // 유사 영화 매핑
            List<SimilarMovieDto> similarMovies = similarMoviesRaw.stream()
                    .map(row -> new SimilarMovieDto(
                            ((Number) row[0]).longValue(),    // movie_id (PK)
                            (String) row[1],                  // title
                            (String) row[2],                  // original_title
                            imageUrlService.poster((String) row[3]), // poster_path
                            ((Number) row[4]).doubleValue()   // similarity_score
                    ))
                    .collect(Collectors.toList());


            dto.setSimilarMovies(similarMovies);
        } catch (Exception e) {
            // 유사 영화 조회 실패시 빈 리스트로 설정
            dto.setSimilarMovies(new ArrayList<>());
            // 로그 기록
//            log.warn("Failed to fetch similar movies for movieId: {}", movieId, e);
        }

        return dto;
    }

    // 상세 DTO 변환
    private MovieDetailDTO convertToDetailDTO(Movie movie) {
        MovieDetailDTO dto = new MovieDetailDTO();
        dto.setMovieId(movie.getMovieId());
        dto.setTitle(movie.getTitle());
        dto.setOriginalTitle(movie.getOriginalTitle());
        dto.setOverview(movie.getOverview());
        dto.setDirector(movie.getDirector());
        dto.setAdult(movie.getAdult());
        dto.setReleaseDate(movie.getReleaseDate());
        dto.setCountries(movie.getCountries());
        dto.setKeywords(movie.getKeywords());
        dto.setRuntime(movie.getRuntime());
        dto.setPosterPath(imageUrlService.poster(movie.getPosterPath()));
        dto.setBackdropPath(imageUrlService.backdrop(movie.getBackdropPath()));
        dto.setGenres(movie.getGenreCache() != null ? movie.getGenreCache() : new String[0]);
        return dto;
    }

    //상세보기 로그인 한 유저기준
    @Transactional(readOnly = true)
    public MovieDetailDTO getMovieDetailWithUserInfo(Long userId, Long movieId) {
        // 영화 + 장르
        Movie movie = movieRepository.findByMovieId(movieId)
                .orElseThrow(() -> new CustomException(ErrorCode.MOVIE_NOT_FOUND));
        MovieDetailDTO dto = new MovieDetailDTO();
        dto.setMovieId(movie.getMovieId());
        dto.setTitle(movie.getTitle());
        dto.setOriginalTitle(movie.getOriginalTitle());
        dto.setAdult(movie.getAdult());
        dto.setOverview(movie.getOverview());
        dto.setDirector(movie.getDirector());
        dto.setRuntime(movie.getRuntime());
        dto.setReleaseDate(movie.getReleaseDate());
        dto.setCountries(movie.getCountries());
        dto.setPosterPath(imageUrlService.poster(movie.getPosterPath()));
        dto.setBackdropPath(imageUrlService.backdrop(movie.getBackdropPath()));
        dto.setGenres(movie.getGenreCache() != null ? movie.getGenreCache() : new String[0]);
        dto.setKeywords(movie.getKeywords());
        // 유저 Rating 조회
        UserRatingId ratingId = new UserRatingId(userId, movieId);
        userRatingRepository.findByUserRatingId(ratingId)
                .ifPresent(r -> dto.setMyRating(r.getRating() / 2.0));

        // 유저 Wishlist 여부
        boolean wishlisted = wishlistRepository.existsById(new WishlistId(userId, movieId));
        dto.setWishlisted(wishlisted);
        // 유사 영화 추가 (상위 10개)
        try {
            List<Object[]> similarMoviesRaw =
                    movieRepository.findTop10SimilarMoviesNative(movieId);

            // 유사 영화 매핑
            List<SimilarMovieDto> similarMovies = similarMoviesRaw.stream()
                    .map(row -> new SimilarMovieDto(
                            ((Number) row[0]).longValue(),    // movie_id (PK)
                            (String) row[1],                  // title
                            (String) row[2],                  // original_title
                            imageUrlService.poster((String) row[3]), // poster_path
                            ((Number) row[4]).doubleValue()   // similarity_score
                    ))
                    .collect(Collectors.toList());
                    dto.setSimilarMovies(similarMovies);
        } catch (Exception e) {
            dto.setSimilarMovies(new ArrayList<>());
//            log.warn("Failed to fetch similar movies for movieId: {}", movieId, e);
        }

        return dto;
    }


    //레이팅 많은 순
    public Page<TopRatedDTO> getTopRatedMovies(int page) {
        Pageable pageable = PageRequest.of(page, FIXED_PAGE_SIZE);
        OffsetDateTime twoWeeksAgo = OffsetDateTime.now().minusWeeks(2);
        Page<Movie> movies = movieRepository.findTopMoviesByRatingCountWithinPeriod(twoWeeksAgo, pageable);

        return movies.map(movie -> {
            TopRatedDTO dto = new TopRatedDTO();
            dto.setMovieId(movie.getMovieId());
            dto.setTitle(movie.getTitle());
            dto.setOriginalTitle(movie.getOriginalTitle());
            dto.setAdult(movie.getAdult());
            dto.setReleaseDate(movie.getReleaseDate());
            dto.setCountries(movie.getCountries());
            dto.setPosterPath(imageUrlService.poster(movie.getPosterPath())); // 여기서 prefix 붙이기
            return dto;
        });
    }


    //찜 많은순
    // Service
    public Page<TopRatedDTO> getTopWishlistMoviesLastTwoWeeks(int page) {
        Pageable pageable = PageRequest.of(page, FIXED_PAGE_SIZE);
        OffsetDateTime twoWeeksAgo = OffsetDateTime.now().minusWeeks(2);

        Page<Movie> movies = movieRepository.findTopMoviesByWishlistCountWithinPeriod(twoWeeksAgo, pageable);

        return movies.map(movie -> {
            TopRatedDTO dto = new TopRatedDTO();
            dto.setMovieId(movie.getMovieId());
            dto.setTitle(movie.getTitle());
            dto.setOriginalTitle(movie.getOriginalTitle());
            dto.setAdult(movie.getAdult());
            dto.setReleaseDate(movie.getReleaseDate());
            dto.setCountries(movie.getCountries());
            dto.setPosterPath(imageUrlService.poster(movie.getPosterPath())); // 여기서 prefix 붙이기
            return dto;
        });
    }


    //검색 기능
    /**
     * 영화 제목 검색
     * @param searchTerm 검색어 (최소 2글자)
     * @param page 페이지 정보
     * @return 검색 결과 페이지
     */
    public Page<SearchResultDTO> searchMovies(String searchTerm, int page) {
        Pageable pageable = PageRequest.of(page, FIXED_PAGE_SIZE);
        // 검색어 유효성 검사
        if (!isValidSearchTerm(searchTerm)) {
//            log.warn("Invalid search term: {}", searchTerm);
            throw new CustomException(ErrorCode.SEARCH_KEYWORD_TOO_SHORT);
        }

        String cleanedSearchTerm = preprocessSearchTerm(searchTerm);
//        log.info("Searching movies with term: '{}' -> '{}'", searchTerm, cleanedSearchTerm);

        try {
            Page<Object[]> results = movieRepository.searchMoviesWithGenresNative(cleanedSearchTerm, pageable);
            // 검색 결과가 없는 경우
            if (results.isEmpty()) {
//                log.info("No movies found for search term: '{}'", cleanedSearchTerm);
                return new PageImpl<>(Collections.emptyList(), pageable, 0); // ✅ 빈 페이지 반환
            }
            List<SearchResultDTO> searchResults = convertToSearchResultDTO(results.getContent());

//            log.info("Found {} movies for search term: '{}'", results.getTotalElements(), cleanedSearchTerm);
            return new PageImpl<>(searchResults, pageable, results.getTotalElements());

        } catch (Exception e) {
//            log.error("Error searching movies with term: {}", cleanedSearchTerm, e);
            throw new CustomException(ErrorCode.SEARCH_ERROR); // 일반적인 검색 에러용 코드
        }
    }

    /**
     * 검색어 유효성 검사
     */
    private boolean isValidSearchTerm(String searchTerm) {
        if (searchTerm == null || searchTerm.trim().isEmpty()) {
            return false;
        }

        String trimmed = searchTerm.trim();
        return trimmed.length() >= MIN_SEARCH_LENGTH;
    }

    /**
     * 검색어 전처리
     */
    private String preprocessSearchTerm(String searchTerm) {
        if (searchTerm == null) {
            return "";
        }

        return searchTerm.trim()
                .replaceAll("\\s+", " "); // 연속된 공백을 하나로 통일
    }

    /**
     * Object[] 결과를 SearchResultDTO로 변환
     */
    private List<SearchResultDTO> convertToSearchResultDTO(List<Object[]> results) {
        return results.stream()
                .map(this::mapToSearchResultDTO)
                .filter(Objects::nonNull) // null인 결과 필터링
                .toList();
    }

    /**
     * Object[] 한 행을 SearchResultDTO로 매핑
     */
    private SearchResultDTO mapToSearchResultDTO(Object[] row) {
        try {
            // release_date 처리 (row[4])
            LocalDate releaseDate = null;
            if (row[4] != null) {
                if (row[4] instanceof java.sql.Date sqlDate) {
                    releaseDate = sqlDate.toLocalDate();
                } else if (row[4] instanceof LocalDate ld) {
                    releaseDate = ld;
                }
            }

            // origin_country (Postgres text[] → String[])
            String[] countries = new String[0];
            if (row[5] != null) {
                if (row[5] instanceof java.sql.Array sqlArray) {
                    countries = (String[]) sqlArray.getArray();
                } else if (row[5] instanceof String[]) {
                    countries = (String[]) row[5];
                } else if (row[5] instanceof String s) {
                    countries = new String[]{s};
                }
            }

            // genres (Postgres text[] → String[])
            String[] genres = new String[0];
            if (row[7] != null) {
                if (row[7] instanceof java.sql.Array sqlArray) {
                    genres = (String[]) sqlArray.getArray();
                } else if (row[7] instanceof String[]) {
                    genres = (String[]) row[7];
                } else if (row[7] instanceof String s) {
                    genres = new String[]{s};
                }
            }

            return new SearchResultDTO(
                    ((Number) row[0]).longValue(), // movieId
                    (String) row[1],               // title
                    (String) row[2],               // original_title
                    (Boolean) row[3],              // adult
                    releaseDate,
                    countries,
                    imageUrlService.poster((String) row[6]),
                    genres
            );
        } catch (Exception e) {
//            log.error("Error mapping search result row: {}", Arrays.toString(row), e);
            throw new CustomException(ErrorCode.DATA_MAPPING_ERROR);
        }
    }

    @Transactional(readOnly = true)
    public Page<SearchResultForUserDTO> searchMoviesForUser(Long userId, String searchTerm, int page) {
        Pageable pageable = PageRequest.of(page, FIXED_PAGE_SIZE);

        if (!isValidSearchTerm(searchTerm)) {
            throw new CustomException(ErrorCode.SEARCH_KEYWORD_TOO_SHORT);
        }

        String cleanedSearchTerm = preprocessSearchTerm(searchTerm);

        Page<Object[]> results = movieRepository.searchMoviesWithGenresNative(cleanedSearchTerm, pageable);
        if (results.isEmpty()) {
            return new PageImpl<>(Collections.emptyList(), pageable, 0);
        }

        // 1) 검색된 movieIds 추출
        List<Long> movieIds = results.getContent().stream()
                .map(row -> ((Number) row[0]).longValue())
                .toList();

        // 2) 유저 평점
        Map<Long, Double> ratingMap = userRatingRepository.findByUserIdAndMovieIds(userId, movieIds).stream()
                .collect(Collectors.toMap(
                        r -> r.getUserRatingId().getMovieId(),
                        r -> r.getRating() / 2.0 // 10점제 → 5점제 변환
                ));

        // 3) 유저 위시리스트
        Set<Long> wishlistedIds = wishlistRepository.findMovieIdsByUserIdAndMovieIds(userId, movieIds);

        // 4) DTO 매핑
        List<SearchResultForUserDTO> searchResults = results.getContent().stream()
                .map(row -> mapToSearchResultForUserDTO(row, ratingMap, wishlistedIds))
                .toList();

        return new PageImpl<>(searchResults, pageable, results.getTotalElements());
    }

    private SearchResultForUserDTO mapToSearchResultForUserDTO(
            Object[] row,
            Map<Long, Double> ratingMap,
            Set<Long> wishlistedIds
    ) {
        try {
            // release_date 처리 (row[4])
            LocalDate releaseDate = null;
            if (row[4] != null) {
                if (row[4] instanceof java.sql.Date sqlDate) {
                    releaseDate = sqlDate.toLocalDate();
                } else if (row[4] instanceof LocalDate ld) {
                    releaseDate = ld;
                }
            }

            // origin_country (row[5] → Postgres text[])
            String[] countries = new String[0];
            if (row[5] != null) {
                if (row[5] instanceof java.sql.Array sqlArray) {
                    countries = (String[]) sqlArray.getArray();
                } else if (row[5] instanceof String[]) {
                    countries = (String[]) row[5];
                } else if (row[5] instanceof String s) {
                    countries = new String[]{s};
                }
            }

            // genres (row[7] → Postgres text[])
            String[] genres = new String[0];
            if (row[7] != null) {
                if (row[7] instanceof java.sql.Array sqlArray) {
                    genres = (String[]) sqlArray.getArray();
                } else if (row[7] instanceof String[]) {
                    genres = (String[]) row[7];
                } else if (row[7] instanceof String s) {
                    genres = new String[]{s};
                }
            }

            Long movieId = ((Number) row[0]).longValue();

            return new SearchResultForUserDTO(
                    movieId,
                    (String) row[1],
                    (String) row[2],
                    (Boolean) row[3],
                    releaseDate,
                    countries,
                    imageUrlService.poster((String) row[6]),
                    genres,
                    ratingMap.getOrDefault(movieId, null),    // myRating
                    wishlistedIds.contains(movieId)           // wishlisted
            );
        } catch (Exception e) {
            throw new CustomException(ErrorCode.DATA_MAPPING_ERROR);
        }
    }



}







