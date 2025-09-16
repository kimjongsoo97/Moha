package com.server.moha.ratings.service;

import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.movies.repository.MovieRepository;
import com.server.moha.ratings.dto.RatingAction;
import com.server.moha.ratings.entity.UserRating;
import com.server.moha.ratings.entity.UserRatingId;
import com.server.moha.ratings.repository.UserRatingRepository;
import com.server.moha.users.service.UserProfileService;
import jakarta.persistence.EntityManager;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
@Transactional
@RequiredArgsConstructor
public class RatingService {
    private final UserRatingRepository userRatingRepository;
    private final MovieRepository movieRepository;
    private final UserProfileService userProfileService;
    private final EntityManager em;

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
