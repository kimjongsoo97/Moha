package com.server.moha.onboarding.entity;

import com.server.moha.common.jpa.BaseTimeEntity;
import com.server.moha.users.entity.User;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.util.HashMap;
import java.util.Map;

@Entity
@Table(name="user_profile", schema = "app")
@Getter
@Setter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class UserProfile extends BaseTimeEntity {

    @Id
    @Column(name = "user_id")
    private Long id; // user_account.user_id와 동일 (PK = FK 패턴이면 @MapsId로 1:1 매핑도 가능)

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @MapsId
    @JoinColumn(name = "user_id") // FK = PK
    private User user;

    @Column(name = "onboarding_type")
    private String onboardingType;

    @Column(name = "onboarding_profile_url")
    private String onboardingProfileUrl;

    @Column(name = "one_liner")
    private String oneLiner;

    // jsonb 매핑
    @JdbcTypeCode(SqlTypes.JSON)
    @Builder.Default
    @Column(name = "hashtags", columnDefinition = "jsonb")
    private Map<String, Boolean> hashtags = new HashMap<>();

}
