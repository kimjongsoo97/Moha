package com.server.moha.profiles.entity;

import com.server.moha.profiles.model.GenreTrait;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.JdbcType;
import org.hibernate.dialect.PostgreSQLEnumJdbcType;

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
    @Enumerated(EnumType.STRING)  // Enum → String 이름으로 매핑
    @Column(name = "trait_code", nullable = false, columnDefinition = "genre_trait_type")
    @JdbcType(PostgreSQLEnumJdbcType.class)   // Postgres ENUM 직접 매핑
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
