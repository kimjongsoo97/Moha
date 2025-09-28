package com.server.moha.profiles.repository;

import com.server.moha.profiles.entity.UserGenre;
import com.server.moha.profiles.model.GenreTrait;
import org.apache.ibatis.annotations.Param;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import java.math.BigDecimal;
import java.util.Collection;
import java.util.List;

public interface UserGenreRepository extends JpaRepository<UserGenre, UserGenre.UserGenreId> {
    List<UserGenre> findByUserId(Long userId);
    boolean existsByUserIdAndTraitCode(Long userId, GenreTrait traitCode);

    /** 선택한 trait 들을 한 번에 8.0으로 업데이트 */
    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("update UserGenre ug " +
            "set ug.score = :score " +
            "where ug.userId = :userId and ug.traitCode in :traits")
    int bulkUpdateScore(@Param("userId") Long userId,
                        @Param("traits") Collection<GenreTrait> traits,
                        @Param("score") BigDecimal score);

}
