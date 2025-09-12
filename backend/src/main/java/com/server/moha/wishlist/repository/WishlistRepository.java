package com.server.moha.wishlist.repository;

import com.server.moha.wishlist.entity.Wishlist;
import com.server.moha.wishlist.entity.WishlistId;
import org.springframework.data.jpa.repository.JpaRepository;


public interface WishlistRepository extends JpaRepository<Wishlist, WishlistId> {

    boolean existsById(WishlistId id);

    long deleteById_UserIdAndId_TmdbMovieId(Long userId, Long tmdbMovieId);
}