package com.server.moha.wishlist.service;

import com.server.moha.common.dto.CursorMetaDTO;
import com.server.moha.common.service.ImageUrlService;
import com.server.moha.wishlist.entity.Wishlist;
import com.server.moha.wishlist.entity.WishlistId;
import com.server.moha.wishlist.repository.WishlistRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.server.moha.common.util.CursorUtil;
import com.server.moha.wishlist.dto.*;


import java.time.OffsetDateTime;
import java.util.Arrays;
import java.util.List;

@Service
@RequiredArgsConstructor
public class WishlistService {

    private final WishlistRepository wishlistRepository;
    private final ImageUrlService imageUrlService;
    // 찜 추가
    @Transactional
    public boolean add(Long userId, Long movieId) {
        WishlistId id = new WishlistId(userId, movieId);
        if (wishlistRepository.existsById(id)) {
            return false; // 이미 존재 → 멱등
        }
        try {
            wishlistRepository.save(Wishlist.of(userId, movieId));
            return true;
        } catch (DataIntegrityViolationException e) {
            // 동시성 등으로 PK 충돌 → 멱등 처리
            return false;
        }
    }

    // 찜 해제
    @Transactional
    public boolean remove(Long userId, Long movieId) {
        long affected = wishlistRepository.deleteById_UserIdAndId_movieId(userId, movieId);
        return affected > 0;
    }

    // 위시리스트

    @Transactional(readOnly = true)
    public WishlistCursorResponse getMyWishlistCursor(Long userId, int size, String cursor) {

        // decode → 커서 해석
        var cur = CursorUtil.decode(cursor, CreatedAtIdCursor.class);
        OffsetDateTime cAt = cur == null ? null : cur.createdAt();
        Long cId = cur == null ? null : cur.id();


        int pageSize = Math.min(Math.max(size, 1), 100);
        var rows = wishlistRepository.fetchPage(userId, cAt, cId, pageSize + 1);

        boolean hasNext = rows.size() == pageSize + 1;
        if (hasNext) rows = rows.subList(0, pageSize);

        String nextCursor = null;
        if (hasNext && !rows.isEmpty()) {
            var last = rows.get(rows.size() - 1);
            var next = new CreatedAtIdCursor(last.getCreatedAt(), last.getMovieId());
            nextCursor = CursorUtil.encode(next);
        }


        List<WishlistItemDTO> content = rows.stream()
                .map(r -> WishlistItemDTO.builder()
                        .movieId(r.getMovieId())
                        .title(r.getTitle())
                        .originalTitle(r.getOriginalTitle())
                        .posterPath(imageUrlService.poster(r.getPosterPath()))
                        .isAdult(Boolean.TRUE.equals(r.getAdult()))
                        .genres(r.getGenres() != null ? Arrays.asList(r.getGenres()) : List.of())
                        .countries(r.getCountries() != null ? Arrays.asList(r.getCountries()) : List.of())
                        .releaseDate(r.getReleaseDate())
                        .myRating(r.getMyRating())
                        .build())
                .toList();

        return WishlistCursorResponse.builder()
                .content(content)
                .meta(CursorMetaDTO.builder()
                        .size(pageSize)
                        .nextCursor(nextCursor)
                        .hasNext(hasNext)
                        .build())
                .build();
    }

}
