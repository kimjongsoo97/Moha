package com.server.moha.movies.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@Table(name = "genres", schema = "movies")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Genre {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // SERIAL 매핑
    @Column(name = "genre_id")
    private Integer genreId;

    @Column(name = "tmdb_genre_id", unique = true)
    private Integer tmdbGenreId;

    @Column(name = "genre_name", nullable = false, columnDefinition = "TEXT")
    private String genreName;
}
