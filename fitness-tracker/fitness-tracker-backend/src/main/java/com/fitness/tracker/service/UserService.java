package com.fitness.tracker.service;

import java.util.List;

import com.fitness.tracker.dto.UserDTO;
import com.fitness.tracker.entity.User;

public interface UserService {
    User createUser(UserDTO userDTO);
    User getUserById(Long id);
    User getUserByEmail(String email);
    List<User> getAllUsers();
    User updateUser(Long id, UserDTO userDTO);
    void deleteUser(Long id);
    User registerUser(UserDTO userDTO);
    boolean validateUserCredentials(String email, String password);
}