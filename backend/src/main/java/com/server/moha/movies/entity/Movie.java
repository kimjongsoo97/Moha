package com.server.moha.movies.entity;

import com.server.moha.common.jpa.BaseTimeEntity;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDate;
import java.time.ZonedDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Getter
@Setter
@Table(name="movies", schema = "movies")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Movie extends BaseTimeEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // BIGSERIAL 매핑
    @Column(name = "movie_id")
    private Long movieId;

    @Column(name = "tmdb_movie_id", unique = true)
    private Long tmdbMovieId;

    @Column(name = "title", nullable = false, columnDefinition = "TEXT")
    private String title;

    @Column(name = "original_title", nullable = false, columnDefinition = "TEXT")
    private String originalTitle;

    @Column(name = "overview", columnDefinition = "TEXT")
    private String overview;

    @Column(name = "adult", nullable = false)
    private Boolean adult;

    @Column(name = "release_date")
    private LocalDate releaseDate;

    @Column(name = "origin_country")
    @JdbcTypeCode(SqlTypes.ARRAY)
    private String[] countries;

    @Column(name = "keywords")
    @JdbcTypeCode(SqlTypes.ARRAY)
    private String[] keywords;

    @Column(name = "runtime")
    private Integer runtime;

    @Column(name = "director", columnDefinition = "TEXT")
    private String director;

    @Column(name = "poster_path", columnDefinition = "TEXT")
    private String posterPath;

    @Column(name = "backdrop_path", columnDefinition = "TEXT")
    private String backdropPath;

    // 상태관리용
    @Column(name = "status", length = 20)
    private String status = "pending";

    @Column(name = "attempt_count")
    private Integer attemptCount = 0;

    @Column(name = "last_attempted_at")
    private ZonedDateTime lastAttemptedAt;


    @Column(name = "genre_cache")
    @JdbcTypeCode(SqlTypes.ARRAY)   // Postgres text[] 매핑
    private String[] genreCache;

//    // 장르 매핑 (movie_id <-> genre_id 기반)
//    @ManyToMany(fetch = FetchType.LAZY)
//    @JoinTable(
//            name = "movie_genres",
//            schema = "movies",
//            joinColumns = @JoinColumn(name = "movie_id"),
//            inverseJoinColumns = @JoinColumn(name = "genre_id")
//    )
//    private Set<Genre> genres = new HashSet<>();
}
