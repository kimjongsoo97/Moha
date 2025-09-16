package com.server.moha.chemistry.service;

import com.server.moha.chemistry.dto.ChemistryPreviewResponse;
import com.server.moha.chemistry.repository.ChemistryPreviewRow;
import com.server.moha.chemistry.repository.ChemistryRepository;
import com.server.moha.common.exception.CustomException;
import com.server.moha.common.exception.ErrorCode;
import com.server.moha.common.service.ImageUrlService;
import com.server.moha.users.entity.User;
import com.server.moha.users.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ChemistryService {

    private final ChemistryRepository chemistryRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public ChemistryPreviewResponse previewByEmail(Long requesterUserId, String rawEmail) {
        String email = normalizeEmail(rawEmail);

        if (requesterUserId != null) {
            String myEmail = userRepository.findById(requesterUserId)
                    .filter(User::getIsActive)
                    .map(u -> u.getEmail() == null ? null : u.getEmail().trim().toLowerCase())
                    .orElse(null);
            if (myEmail != null && myEmail.equals(email)) {
                throw new CustomException(ErrorCode.SELF_SEARCH_NOT_ALLOWED);
            }
        }

        ChemistryPreviewRow row = chemistryRepository.findPreviewByEmail(email)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));


        String profileUrl = (row.getProfileUrl() == null || row.getProfileUrl().isBlank())
                ? null : row.getProfileUrl();


        List<String> tags = null;
        if (row.getHashtags() != null && row.getHashtags().length > 0) {
            // 빈 문자열 제거
            String[] cleaned = Arrays.stream(row.getHashtags())
                    .filter(s -> s != null && !s.isBlank())
                    .toArray(String[]::new);
            if (cleaned.length > 0) tags = List.of(cleaned);
        }

        return new ChemistryPreviewResponse(
                row.getEmail(),
                row.getNickname(),
                profileUrl,
                tags
        );
    }

    private String normalizeEmail(String email) {
        return email == null ? null : email.trim().toLowerCase();
    }

}
