package com.server.moha.movie.controller;

import com.server.moha.common.dto.ApiResponseDTO;
import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.movie.dto.MovieDetailDTO;
import com.server.moha.movie.dto.MovieListDTO;
import com.server.moha.movie.dto.SearchResultDTO;
import com.server.moha.movie.service.MovieService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/v1/movies")
@Slf4j
@RequiredArgsConstructor
public class MovieController {


    private final MovieService movieService;


    @GetMapping
    public ApiResponseDTO<Page<MovieListDTO>> getAllMovies(
            @RequestParam(defaultValue = "0") int page,
            @AuthenticationPrincipal Long userId) {

        Page<MovieListDTO> moviePage;

  //      if (userId != null) {
            // 로그인한 사용자: 개인화된 정보 포함
//           moviePage = movieService.getAllMoviesWithUserInfo(page, userId);
    //    } else {
            // 비로그인 사용자: 기본 영화 리스트만
            moviePage = movieService.getAllMovies(page);
      //  }

        return ApiResponseDTO.success(moviePage);
    }

    //detail 페이지
    @GetMapping("/detail")
    public ApiResponseDTO<MovieDetailDTO> getMovieDetails(@RequestParam Long movieId) {
        MovieDetailDTO detail =  movieService.getMovieDetail(movieId);
        return ApiResponseDTO.success(detail);
    }

    //레이팅 많은 순


    //찜 많은 순 목록 가져오기
    @GetMapping("/trending/wishilist")
    public ApiResponseDTO<Page<MovieListDTO>> getMovieByMostWishlisted(@RequestParam(defaultValue = "0") int page){
        Page<MovieListDTO> list = movieService.getTopWishlistMovies(page);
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
    public ApiResponseDTO<Page<SearchResultDTO>> searchMovies(
            @RequestParam("keyword") String searchTerm,
            @RequestParam(defaultValue = "0") int page) {

        log.info("Movie search request - term: '{}', page: {}", searchTerm, page);

        Page<SearchResultDTO> results = movieService.searchMovies(searchTerm, page);

        log.info("Search completed - term: '{}', found: {} movies",
                searchTerm, results.getTotalElements());

        return ApiResponseDTO.success(results);
    }




}
