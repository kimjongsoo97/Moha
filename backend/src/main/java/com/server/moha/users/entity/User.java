package com.server.moha.users.entity;

import com.server.moha.common.jpa.BaseTimeEntity;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.SQLDelete;
import org.hibernate.annotations.Where;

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

    @Column(name = "oauth_provider", length = 12, nullable = false)
    private String oauthProvider;

    @Column(name = "provider_uid", length = 128)
    private String providerUid;

    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;

    @Column(name = "deleted_at", columnDefinition = "timestamptz")
    private OffsetDateTime deletedAt;

    @Column(name="show_my_rating", nullable = false)
    private Boolean showMyRating = Boolean.TRUE;

    @Builder
    public User(String email, String passwordHash, String nickname, String oauthProvider, String providerUid) {
        this.email = email;
        this.passwordHash = passwordHash;
        this.nickname = nickname;
        this.oauthProvider = oauthProvider;
        this.providerUid = providerUid;
    }
}