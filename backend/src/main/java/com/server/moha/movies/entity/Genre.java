package com.server.moha.movies.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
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
    @Column(name = "tmdb_genre_id")
    private Integer genreId;

    @Column(name = "genre_name", nullable = false, columnDefinition = "TEXT")
    private String genreName;
}