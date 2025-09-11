package com.server.moha.movie.service;

import com.server.moha.movie.dto.MovieListDTO;
import com.server.moha.movie.entity.Movie; // Movie 엔티티 import 필요
import com.server.moha.movie.repository.MovieRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
@Slf4j
@RequiredArgsConstructor
public class MovieService {

    private final MovieRepository movieRepository;
    private static final int FIXED_PAGE_SIZE = 10;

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
        dto.setOverview(movie.getOverview());
        dto.setReleaseDate(movie.getReleaseDate());
        dto.setOriginCountry(movie.getOriginCountry());
        dto.setRuntime(Optional.ofNullable(movie.getRuntime()).orElse(0));
        dto.setDirector(movie.getDirector());
        return dto;
    }
    //getAllMoviesWithUserInfo >> 사용자 정보(찜, 레이팅)합친 리스트


}