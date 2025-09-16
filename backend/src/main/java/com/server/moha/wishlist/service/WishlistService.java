package com.server.moha.wishlist.service;

import com.server.moha.common.dto.CursorMetaDTO;
import com.server.moha.common.service.ImageUrlService;
import com.server.moha.wishlist.entity.Wishlist;
import com.server.moha.wishlist.entity.WishlistId;
import com.server.moha.wishlist.repository.WishlistPageRow;
import com.server.moha.wishlist.repository.WishlistRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.server.moha.common.util.CursorUtil;
import com.server.moha.wishlist.dto.*;


import java.time.Instant;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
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

        int pageSize = (size <= 0 || size > 100) ? 20 : size;

        // 커서 디코드 (Instant)
        CreatedAtIdCursor cur = CursorUtil.decode(cursor, CreatedAtIdCursor.class);
        Instant createdAtInstant = (cur == null) ? null : cur.createdAt();
        Long cursorMovieId = (cur == null) ? null : cur.id();

        // 레포는 timestamptz를 받으니 레포 호출 직전에만 OffsetDateTime(UTC)로 변환
        OffsetDateTime cursorCreatedAt = (createdAtInstant == null)
                ? null
                : OffsetDateTime.ofInstant(createdAtInstant, ZoneOffset.UTC);

        List<WishlistPageRow> fetched = wishlistRepository.fetchPage(
                userId,
                cursorCreatedAt,
                cursorMovieId,
                pageSize + 1
        );

        boolean hasNext = fetched.size() > pageSize;
        List<WishlistPageRow> rows = hasNext ? fetched.subList(0, pageSize) : fetched;

        String nextCursor = null;
        if (hasNext && !rows.isEmpty()) {
            WishlistPageRow last = rows.get(rows.size() - 1);
            // 프로젝션의 getCreatedAt()도 Instant이므로 그대로 커서에 담기
            nextCursor = CursorUtil.encode(new CreatedAtIdCursor(last.getCreatedAt(), last.getMovieId()));
        }

        List<WishlistItemDTO> content = rows.stream()
                .map(r -> WishlistItemDTO.builder()
                        .movieId(r.getMovieId())
                        .title(r.getTitle())
                        .originalTitle(r.getOriginalTitle())
                        .posterPath(imageUrlService.poster(r.getPosterPath()))
                        .isAdult(Boolean.TRUE.equals(r.getAdult()))
                        .genres(r.getGenres() != null ? java.util.Arrays.asList(r.getGenres()) : java.util.List.of())
                        .countries(r.getCountries() != null ? java.util.Arrays.asList(r.getCountries()) : java.util.List.of())
                        .releaseDate(r.getReleaseDate())
                        .myRating(r.getMyRating())
                        .build())
                .toList();

        CursorMetaDTO meta = CursorMetaDTO.builder()
                .size(pageSize)
                .nextCursor(nextCursor)
                .hasNext(hasNext)
                .build();

        return WishlistCursorResponse.builder()
                .content(content)
                .meta(meta)
                .build();
    }


}
