package com.server.moha.users.controller;

import com.server.moha.common.security.AuthPrincipal;
import com.server.moha.common.util.CookieUtil;
import com.server.moha.users.service.UserService;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/v1/users")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;

    @DeleteMapping("/me")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deactivateMe(@AuthenticationPrincipal AuthPrincipal me,
                                           HttpServletResponse res) {
        userService.deactivateUser(me.getUserId());

        res.addCookie(CookieUtil.expireAccessTokenCookie());
    }

}
