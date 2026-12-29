package com.ims.auth;

import com.ims.auth.AuthDtos.AuthResponse;
import com.ims.auth.AuthDtos.LoginRequest;
import com.ims.auth.AuthDtos.RegisterRequest;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock private UserRepository userRepository;
    @Mock private PasswordEncoder passwordEncoder;
    @Mock private JwtUtil jwtUtil;
    @InjectMocks private AuthService authService;

    @Test
    void register_shouldEncodePasswordAndReturnToken() {
        RegisterRequest req = new RegisterRequest("Asha", "asha@ims.com", "secret123", "ADMIN");
        User saved = new User(1L, "Asha", "asha@ims.com", "encoded-pw", "ADMIN");

        when(userRepository.existsByEmailIgnoreCase("asha@ims.com")).thenReturn(false);
        when(passwordEncoder.encode("secret123")).thenReturn("encoded-pw");
        when(userRepository.save(any(User.class))).thenReturn(saved);
        when(jwtUtil.generateToken(saved)).thenReturn("mock-jwt-token");

        AuthResponse res = authService.register(req);

        assertEquals("mock-jwt-token", res.token());
        assertEquals("ADMIN", res.role());
        verify(userRepository).save(any(User.class));
    }

    @Test
    void register_shouldThrowConflictOnDuplicateEmail() {
        when(userRepository.existsByEmailIgnoreCase("dup@ims.com")).thenReturn(true);
        assertThrows(ResponseStatusException.class,
                () -> authService.register(new RegisterRequest("Dup", "dup@ims.com", "secret123", "EMPLOYEE")));
        verify(userRepository, never()).save(any());
    }

    @Test
    void login_shouldReturnTokenWhenCredentialsMatch() {
        User user = new User(1L, "Admin", "admin@ims.com", "hash", "ADMIN");
        when(userRepository.findByEmailIgnoreCase("admin@ims.com")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("admin123", "hash")).thenReturn(true);
        when(jwtUtil.generateToken(user)).thenReturn("jwt-123");

        AuthResponse res = authService.login(new LoginRequest("admin@ims.com", "admin123"));
        assertEquals("jwt-123", res.token());
    }

    @Test
    void login_shouldThrowUnauthorizedOnWrongPassword() {
        User user = new User(1L, "Admin", "admin@ims.com", "hash", "ADMIN");
        when(userRepository.findByEmailIgnoreCase("admin@ims.com")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("wrong", "hash")).thenReturn(false);

        assertThrows(ResponseStatusException.class,
                () -> authService.login(new LoginRequest("admin@ims.com", "wrong")));
    }
}
