package com.fitness.tracker.controller;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.fitness.tracker.dto.UserDTO;
import com.fitness.tracker.entity.User;
import com.fitness.tracker.model.ApiResponse;
import com.fitness.tracker.service.UserService;
import com.fitness.tracker.utils.ResponseHandler;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserService userService;

    // Add this test endpoint
    @GetMapping("/test")
    public ResponseEntity<Map<String, Object>> testConnection() {
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Backend is working! CORS and Security configured successfully.");
        response.put("status", "OK");
        response.put("timestamp", LocalDateTime.now().toString());
        response.put("service", "Fitness Tracker API");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<User>> registerUser(@Valid @RequestBody UserDTO userDTO) {
        try {
            User user = userService.registerUser(userDTO);
            return ResponseHandler.success("User registered successfully", user);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<User>> loginUser(@RequestBody LoginRequest loginRequest) {
        try {
            if (userService.validateUserCredentials(loginRequest.getEmail(), loginRequest.getPassword())) {
                User user = userService.getUserByEmail(loginRequest.getEmail());
                return ResponseHandler.success("Login successful", user);
            } else {
                return ResponseHandler.error("Invalid email or password");
            }
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<User>>> getAllUsers() {
        try {
            List<User> users = userService.getAllUsers();
            return ResponseHandler.success("Users retrieved successfully", users);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<User>> getUserById(@PathVariable Long id) {
        try {
            User user = userService.getUserById(id);
            return ResponseHandler.success("User retrieved successfully", user);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<User>> updateUser(@PathVariable Long id, @Valid @RequestBody UserDTO userDTO) {
        try {
            User user = userService.updateUser(id, userDTO);
            return ResponseHandler.success("User updated successfully", user);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteUser(@PathVariable Long id) {
        try {
            userService.deleteUser(id);
            return ResponseHandler.success("User deleted successfully", null);
        } catch (Exception e) {
            return ResponseHandler.error(e.getMessage());
        }
    }

    // Inner class for login request
    public static class LoginRequest {
        private String email;
        private String password;

        // Getters and setters
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }
}