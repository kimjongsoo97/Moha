package com.server.moha.movie.controller;

import com.server.moha.common.dto.ApiResponseDTO;
import com.server.moha.movie.dto.MovieDetailDTO;
import com.server.moha.movie.dto.MovieListDTO;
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

}
