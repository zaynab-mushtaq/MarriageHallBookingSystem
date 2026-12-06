package com.aiet.marriagehall.controller;

import java.security.Principal;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    @GetMapping("/session")
    public ResponseEntity<Map<String, String>> currentSession(Principal principal) {
        return ResponseEntity.ok(Map.of(
            "authenticated", "true",
            "username", principal.getName()
        ));
    }
}
