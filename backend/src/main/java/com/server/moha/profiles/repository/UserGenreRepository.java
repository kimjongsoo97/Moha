package com.server.moha.profiles.repository;

import com.server.moha.profiles.entity.UserGenre;
import com.server.moha.profiles.model.GenreTrait;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UserGenreRepository extends JpaRepository<UserGenre, UserGenre.UserGenreId> {
    List<UserGenre> findByUserId(Long userId);
    boolean existsByUserIdAndTraitCode(Long userId, GenreTrait traitCode);
}
