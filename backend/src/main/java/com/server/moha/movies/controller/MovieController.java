package com.server.moha.movies.controller;

import com.server.moha.common.dto.ApiResponseDTO;
import com.server.moha.common.security.AuthPrincipal;
import com.server.moha.movies.dto.MovieDetailDTO;
import com.server.moha.movies.dto.MovieListDTO;
import com.server.moha.movies.dto.SearchResultDTO;
import com.server.moha.movies.dto.TopRatedDTO;
import com.server.moha.movies.service.MovieService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/v1/movies")
@Slf4j
@RequiredArgsConstructor
public class MovieController {


    private final MovieService movieService;

    //전체 리스트(레이팅용)
    @GetMapping
    public ApiResponseDTO<Page<?>> getAllMovies(
            @RequestParam(defaultValue = "0") int page,
            @AuthenticationPrincipal AuthPrincipal me) {

        Long userId = (me != null) ? me.getUserId() : null;

        Page<?> moviePage = (userId != null)
                ? movieService.getRandomMoviesForUser(userId, page)   // Page<MovieListForUserDTO>
                : movieService.getAllMovies(page);                    // Page<MovieListDTO>

        return ApiResponseDTO.success(moviePage);
    }

    //detail 페이지
    @GetMapping("/detail/{movieId}")
    public ApiResponseDTO<MovieDetailDTO> getMovieDetails(@PathVariable Long movieId,
                                                          @AuthenticationPrincipal AuthPrincipal me) {
        Long userId = (me != null) ? me.getUserId() : null;

        MovieDetailDTO detail =  (userId != null)
                ?movieService.getMovieDetailWithUserInfo(userId, movieId)
                :movieService.getMovieDetail(movieId);
        return ApiResponseDTO.success(detail);
    }

    //레이팅 많은 순
    @GetMapping("/trending/rating")
    public ApiResponseDTO<Page<TopRatedDTO>> getTopRatedMovies(@RequestParam(defaultValue = "0") int page) {
        Page<TopRatedDTO> topRatedPage = movieService.getTopRatedMovies(page);
        return ApiResponseDTO.success(topRatedPage);
    }

    //찜 많은 순 목록 가져오기
    @GetMapping("/trending/wishlist")
    public ApiResponseDTO<Page<TopRatedDTO>> getMovieByMostWishlisted(@RequestParam(defaultValue = "0") int page){
        Page<TopRatedDTO> list = movieService.getTopWishlistMoviesLastTwoWeeks(page);
        return ApiResponseDTO.success(list);
    }

    //검색
    /**
     * 영화 제목 검색
     *
     * @param searchTerm 검색어 (최소 2글자 이상)
     * @param page 페이지 번호 (기본값: 0)
     * @return 검색된 영화 목록
     *
     * 사용 예시:
     * GET /api/movies/search?q=어벤져스
     * GET /api/movies/search?q=어벤져스&page=1
     * GET /api/movies/search?q=avengers&page=0
     */
    @GetMapping("/search")
    public ApiResponseDTO<Page<?>> searchMovies(
            @RequestParam("keyword") String searchTerm,
            @RequestParam(defaultValue = "0") int page,
            @AuthenticationPrincipal AuthPrincipal me) {

        Long userId = (me != null) ? me.getUserId() : null;

        Page<?> results = (userId != null)
                ? movieService.searchMoviesForUser(userId, searchTerm, page)   // Page<SearchResultForUserDTO>
                : movieService.searchMovies(searchTerm, page);                 // Page<SearchResultDTO>

        return ApiResponseDTO.success(results);
    }
}
