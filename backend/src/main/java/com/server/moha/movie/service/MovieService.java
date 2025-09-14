package com.server.moha.movie.service;

import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.movie.dto.GenreDTO;
import com.server.moha.movie.dto.MovieDetailDTO;
import com.server.moha.movie.dto.MovieListDTO;
import com.server.moha.movie.entity.Movie; // Movie 엔티티 import 필요
import com.server.moha.movie.repository.GenreRepository;
import com.server.moha.movie.repository.MovieRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Slf4j
@RequiredArgsConstructor
public class MovieService {

    private final MovieRepository movieRepository;
    private final GenreRepository genreRepository;
    //한번에 몇개씩 보내줄 지는 추후 변경 가능 우선은 10개
    private static final int FIXED_PAGE_SIZE = 10;
    
    //랜덤하게 뿌려주는 리스트 (랜덤하게 뿌려줌)
    //비로그인 기준
    @Transactional(readOnly = true)
    public Page<MovieListDTO> getAllMovies(int page) {
        Pageable pageable = PageRequest.of(page, FIXED_PAGE_SIZE);

        // 랜덤 정렬로 조회
        Page<Movie> moviePage = movieRepository.findAllRandomly(pageable);

        return moviePage.map(this::convertToDTO);
    }

    private MovieListDTO convertToDTO(Movie movie) {
        MovieListDTO dto = new MovieListDTO();
        dto.setMovieId(movie.getMovieId());
        dto.setTitle(movie.getTitle());
        dto.setOriginalTitle(movie.getOriginalTitle());
        dto.setPosterPath(movie.getPosterPath());
        dto.setReleaseDate(movie.getReleaseDate());
        dto.setOriginCountry(movie.getOriginCountry());
        return dto;
    }
    //getAllMoviesWithUserInfo >> 사용자 정보(찜, 레이팅)합친 리스트





    // 영화 상세 정보 조회 (장르 포함)
    // 비회원 기준
    @Transactional(readOnly = true)
    public MovieDetailDTO getMovieDetail(Long movieId) {
        Movie movie = movieRepository.findByMovieIdWithGenres(movieId)
                .orElseThrow(() -> new CustomException(ErrorCode.MOVIE_NOT_FOUND));

        return convertToDetailDTO(movie);
    }

    private MovieDetailDTO convertToDetailDTO(Movie movie) {
        MovieDetailDTO dto = new MovieDetailDTO();
        dto.setMovieId(movie.getMovieId());
        dto.setTitle(movie.getTitle());
        dto.setOriginalTitle(movie.getOriginalTitle());
        dto.setOverview(movie.getOverview());
        dto.setAdult(movie.getAdult());
        dto.setReleaseDate(movie.getReleaseDate());
        dto.setOriginCountry(movie.getOriginCountry());
        dto.setRuntime(movie.getRuntime());
        dto.setPosterPath(movie.getPosterPath());
        dto.setBackdropPath(movie.getBackdropPath());
        // 장르 변환
        List<GenreDTO> genreDTOs = movie.getGenres().stream()
                .map(genre -> new GenreDTO(genre.getGenreId(), genre.getGenreName()))
                .collect(Collectors.toList());
        dto.setGenres(genreDTOs);

        return dto;
    }


    

}