package com.server.moha.chemistry.repository;

import com.server.moha.users.entity.User;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.Repository;
import org.springframework.data.repository.query.Param;

import java.util.Optional;


public interface ChemistryRepository extends Repository<User, Long> { // ✅ 엔티티로!
    @Query(value = """
      SELECT
          ua.email                         AS email,
          ua.nickname                      AS nickname,
          up.onboarding_profile_url        AS profileUrl,
          (
            SELECT ARRAY(
              SELECT e.key
              FROM jsonb_each(up.hashtags) AS e(key, val)
              WHERE (e.val)::text = 'true'
                 OR LOWER(REPLACE((e.val)::text, '\"', '')) = 'true'
              LIMIT 3
            )
          )                                 AS hashtags
      FROM app.user_account ua
      LEFT JOIN app.user_profile up ON up.user_id = ua.user_id
      WHERE ua.is_active = true
        AND LOWER(ua.email) = LOWER(:email)
      LIMIT 1
      """, nativeQuery = true)
    Optional<ChemistryPreviewRow> findPreviewByEmail(@Param("email") String email);

}