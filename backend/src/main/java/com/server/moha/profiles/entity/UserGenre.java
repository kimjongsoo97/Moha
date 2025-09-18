package com.server.moha.profiles.entity;

import com.server.moha.profiles.converter.GenreTraitConverter;
import com.server.moha.profiles.model.GenreTrait;
import jakarta.persistence.*;
import lombok.*;

import java.io.Serializable;
import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "user_genre", schema = "app")
@IdClass(UserGenre.UserGenreId.class)
public class UserGenre {
    @Id
    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Id
    @Column(name = "trait_code", nullable = false, columnDefinition = "genre_trait_type")
    @Convert(converter = GenreTraitConverter.class)
    private GenreTrait traitCode;


    @Column(name = "score", nullable = false, precision = 4, scale = 1)
    private BigDecimal score;

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class UserGenreId implements Serializable {
        private Long userId;
        private GenreTrait traitCode;
    }
}
