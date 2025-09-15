package com.server.moha.onboarding.repository;
import com.server.moha.onboarding.entity.UserProfile;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserProfileRepository extends JpaRepository<UserProfile, Long> {
    boolean existsById(Long id);
}
