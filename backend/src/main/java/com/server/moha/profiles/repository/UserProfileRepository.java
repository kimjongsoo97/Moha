package com.server.moha.profiles.repository;
import com.server.moha.profiles.entity.UserProfile;
import org.springframework.data.repository.query.Param;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

public interface UserProfileRepository extends JpaRepository<UserProfile, Long> {

    boolean existsByUserId(Long userId);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("update UserProfile p set p.level = 1 where p.userId = :userId and p.level = 0")
    int promoteLevelToOneIfZero(@Param("userId") Long userId);

}
