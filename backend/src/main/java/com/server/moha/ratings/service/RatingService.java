package com.server.moha.ratings.service;

import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.movie.repository.MovieRepository;
import com.server.moha.ratings.dto.RatingAction;
import com.server.moha.ratings.entity.UserRating;
import com.server.moha.ratings.entity.UserRatingId;
import com.server.moha.ratings.repository.UserRatingRepository;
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

    /**
     * @param rating 0.5 ~ 5.0
     * */
    public RateResult rate(long userId, long tmdbMovieId, double rating) {
        if(!movieRepository.existsByMovieId(tmdbMovieId)) {
            throw new CustomException(ErrorCode.MOVIE_NOT_FOUND);
        }

        short units = toUnits(rating);

        UserRatingId id = new UserRatingId(userId, tmdbMovieId);
        Optional<UserRating> existing = userRatingRepository.findById(id);

        if(existing.isPresent()) {
            UserRating userRating = existing.get();
            if(userRating.getRating() != null && userRating.getRating() == units) {
                userRatingRepository.delete(userRating);
                return new RateResult(RatingAction.DELETED, null);
            } else {
                userRating.changeRating(units);
                return new RateResult(RatingAction.UPDATED, toDisplay(userRating.getRating()));
            }
        } else {
            UserRating created = userRatingRepository.save(UserRating.of(userId, tmdbMovieId, units));
            return new RateResult(RatingAction.CREATED, toDisplay(created.getRating()));
        }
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
