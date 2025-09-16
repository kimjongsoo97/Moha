package com.server.moha.ratings.service;

import com.server.moha.common.dto.CursorMetaDTO;
import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.common.service.ImageUrlService;
import com.server.moha.common.util.CursorUtil;
import com.server.moha.movies.repository.MovieRepository;
import com.server.moha.ratings.dto.RatingAction;
import com.server.moha.ratings.dto.RatingCursor;
import com.server.moha.ratings.dto.RatingListCursorResponse;
import com.server.moha.ratings.dto.RatingListItemDTO;
import com.server.moha.ratings.entity.UserRating;
import com.server.moha.ratings.entity.UserRatingId;
import com.server.moha.ratings.repository.RatingPageRow;
import com.server.moha.ratings.repository.UserRatingRepository;
import com.server.moha.users.service.UserProfileService;
import jakarta.persistence.EntityManager;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
@RequiredArgsConstructor
public class RatingService {
    private final UserRatingRepository userRatingRepository;
    private final MovieRepository movieRepository;
    private final UserProfileService userProfileService;
    private final EntityManager em;
    private final ImageUrlService imageUrlService;


    @Transactional(readOnly = true)
    public RatingListCursorResponse getMyRatings(Long userId, int size, String cursor) {
        int pageSize = (size <= 0 || size > 100) ? 20 : size;

        RatingCursor cur = CursorUtil.decode(cursor, RatingCursor.class);
        OffsetDateTime cursorTs = (cur == null) ? null : OffsetDateTime.ofInstant(cur.sortTs(), ZoneOffset.UTC);

        List<RatingPageRow> fetched = userRatingRepository.findMyRatingsPage(
                userId,
                pageSize + 1,
                cursorTs,                          // ← OffsetDateTime 전달
                (cur == null) ? null : cur.movieId()
        );

        boolean hasNext = fetched.size() > pageSize;
        List<RatingPageRow> rows = hasNext ? fetched.subList(0, pageSize) : fetched;

        List<RatingListItemDTO> items = new ArrayList<>(rows.size());
        for (RatingPageRow r : rows) {
            items.add(RatingListItemDTO.builder()
                    .movieId(r.getMovieId())
                    .title(r.getTitle())
                    .originalTitle(r.getOriginalTitle())
                    .posterPath(imageUrlService.poster(r.getPosterPath()))
                    .isAdult(Boolean.TRUE.equals(r.getAdult()))
                    .genres(r.getGenres() != null ? Arrays.asList(r.getGenres()) : List.of())
                    .countries(r.getCountries() != null ? Arrays.asList(r.getCountries()) : List.of())
                    .releaseDate(r.getReleaseDate())
                    .myRating(r.getMyRating()) // 이미 0.5~5.0
                    .wishlisted(Boolean.TRUE.equals(r.getWishlisted()))
                    .build());
        }

        String nextCursor = null;
        if (hasNext && !rows.isEmpty()) {
            RatingPageRow last = rows.get(rows.size() - 1);
            nextCursor = CursorUtil.encode(new RatingCursor(last.getSortTs(), last.getMovieId()));
        }

        CursorMetaDTO meta = CursorMetaDTO.builder()
                .size(pageSize)
                .nextCursor(nextCursor)
                .hasNext(hasNext)
                .build();

        return RatingListCursorResponse.builder()
                .content(items)
                .meta(meta)
                .build();
    }



    /**
     * @param rating 0.5 ~ 5.0
     * */
    public RateResult rate(long userId, long movieId, double rating) {
        if(!movieRepository.existsByMovieId(movieId)) {
            throw new CustomException(ErrorCode.MOVIE_NOT_FOUND);
        }

        short units = toUnits(rating);

        UserRatingId id = new UserRatingId(userId, movieId);
        Optional<UserRating> existing = userRatingRepository.findById(id);

        RatingAction action;
        UserRating target = null;

        if(existing.isPresent()) {
            UserRating userRating = existing.get();
            if(userRating.getRating() != null && userRating.getRating() == units) {
                userRatingRepository.delete(userRating);
                action = RatingAction.DELETED;
            } else {
                userRating.changeRating(units);
                action = RatingAction.UPDATED;
                target = userRating;
            }
        } else {
            action = RatingAction.CREATED;
            target = userRatingRepository.save(UserRating.of(userId, movieId, units));
        }

        em.flush();
        userProfileService.onRatingChanged(userId);

        Double currentRating = (action == RatingAction.DELETED)
                ? null
                : toDisplay(target != null ? target.getRating() : null);
        return new RateResult(action, currentRating);
    }

    private short toUnits(double rating) {
        int u = (int) Math.round(rating * 2.0);
        if(u < 1 || u > 10) {
            throw new CustomException(ErrorCode.INVALID_RATING);
        }
        return (short) u;
    }

    private Double toDisplay(Short units) {
        if(units == null) {
            return null;
        }
        return units / 2.0;
    }

    public record RateResult(RatingAction action, Double currentRating) {}
}
