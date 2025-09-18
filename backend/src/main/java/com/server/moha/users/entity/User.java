package com.server.moha.users.entity;

import com.server.moha.common.jpa.BaseTimeEntity;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.JdbcType;
import org.hibernate.annotations.SQLDelete;
import org.hibernate.annotations.Where;
import org.hibernate.dialect.PostgreSQLEnumJdbcType;

import java.time.OffsetDateTime;

@Entity
@Getter
@Setter
@Table(name = "user_account", schema = "app")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@SQLDelete(sql = "UPDATE app.user_account SET deleted_at = NOW(), is_active = false WHERE user_id = ?")
@Where(clause = "is_active = true")
public class User extends BaseTimeEntity {

    @Id
    @Column(name = "user_id")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long userId;

    @Column(name = "email", length = 320, nullable = false, unique = true)
    private String email;

    @Column(name = "password_hash", length = 255)
    private String passwordHash;

    @Column(name = "nickname", length = 40, nullable = false, unique = true)
    private String nickname;

    // ✅ ENUM 매핑 (Postgres ENUM 직접 사용)
    @Enumerated(EnumType.STRING)
    @Column(name = "oauth_provider", nullable = false, columnDefinition = "oauth_provider_type")
    @JdbcType(PostgreSQLEnumJdbcType.class)   // 핵심!
    private OAuthProviderType oauthProvider;


    @Column(name = "provider_uid", length = 128)
    private String providerUid;

    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;

    @Column(name = "deleted_at", columnDefinition = "timestamptz")
    private OffsetDateTime deletedAt;

    @Column(name="show_my_rating", nullable = false)
    private Boolean showMyRating = Boolean.TRUE;

    @Builder
    public User(String email, String passwordHash, String nickname,
                OAuthProviderType oauthProvider, String providerUid) {  // 파라미터 타입도 변경
        this.email = email;
        this.passwordHash = passwordHash;
        this.nickname = nickname;
        this.oauthProvider = oauthProvider;
        this.providerUid = providerUid;
    }
}