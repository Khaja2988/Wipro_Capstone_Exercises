package com.ims.auth;

import com.ims.auth.AuthDtos.AuthResponse;
import com.ims.auth.AuthDtos.LoginRequest;
import com.ims.auth.AuthDtos.RegisterRequest;
import com.ims.auth.AuthDtos.UserSummary;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    public AuthResponse register(RegisterRequest req) {
        if (userRepository.existsByEmailIgnoreCase(req.email())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already registered");
        }
        String role = "ADMIN".equalsIgnoreCase(req.role()) ? "ADMIN" : "EMPLOYEE";
        User user = new User(null, req.name().trim(), req.email().trim().toLowerCase(),
                passwordEncoder.encode(req.password()), role);
        User saved = userRepository.save(user);
        return new AuthResponse(jwtUtil.generateToken(saved), saved.getId(), saved.getName(), saved.getEmail(), saved.getRole());
    }

    public AuthResponse login(LoginRequest req) {
        User user = userRepository.findByEmailIgnoreCase(req.email())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password"));
        if (!passwordEncoder.matches(req.password(), user.getPassword())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }
        return new AuthResponse(jwtUtil.generateToken(user), user.getId(), user.getName(), user.getEmail(), user.getRole());
    }

    public List<UserSummary> getAllUsers() {
        return userRepository.findAll().stream()
                .map(u -> new UserSummary(u.getId(), u.getName(), u.getEmail(), u.getRole()))
                .toList();
    }
}
