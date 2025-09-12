package com.server.moha.wishlist.service;

import com.server.moha.wishlist.entity.Wishlist;
import com.server.moha.wishlist.entity.WishlistId;
import com.server.moha.wishlist.repository.WishlistRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;


@Service
@RequiredArgsConstructor
public class WishlistService {

    private final WishlistRepository wishlistRepository;

    // 찜 추가
    @Transactional
    public boolean add(Long userId, Long tmdbMovieId) {
        WishlistId id = new WishlistId(userId, tmdbMovieId);
        if (wishlistRepository.existsById(id)) {
            return false; // 이미 존재 → 멱등
        }
        try {
            wishlistRepository.save(Wishlist.of(userId, tmdbMovieId));
            return true;
        } catch (DataIntegrityViolationException e) {
            // 동시성 등으로 PK 충돌 → 멱등 처리
            return false;
        }
    }

    // 찜 해제
    @Transactional
    public boolean remove(Long userId, Long tmdbMovieId) {
        long affected = wishlistRepository.deleteById_UserIdAndId_TmdbMovieId(userId, tmdbMovieId);
        return affected > 0;
    }
}
