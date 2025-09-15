package com.server.moha.users.repository;

import com.server.moha.users.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);
    boolean existsByNickname(String nickname);
    boolean existsByEmailAndIsActiveTrue(String email);
    boolean existsByNicknameAndIsActiveTrue(String nickname);

    // 닉네임 변경
    boolean existsByNicknameAndIsActiveTrueAndUserIdNot(String nickname, Long userId);
}
