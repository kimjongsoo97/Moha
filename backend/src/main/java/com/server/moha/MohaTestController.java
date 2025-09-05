package com.server.moha;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class MohaTestController {

    @GetMapping("/test")
    public String test() {
        return "test.ok";
    }
}