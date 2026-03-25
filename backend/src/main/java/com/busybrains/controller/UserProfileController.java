package com.busybrains.controller;

import com.busybrains.dto.ChangePasswordRequest;
import com.busybrains.dto.UserProfileDTO;
import com.busybrains.service.UserService;
import jakarta.validation.Valid;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

/**
 * User Profile Controller - Handles user profile management endpoints
 */
@RestController
@RequestMapping("/api/profile")
@Slf4j
public class UserProfileController {

    @Autowired
    private UserService userService;

    /**
     * Get current user profile
     * GET /api/profile
     */
    @GetMapping
    public ResponseEntity<?> getUserProfile(Authentication authentication) {
        try {
            String username = authentication.getName();
            UserProfileDTO profile = userService.getUserProfile(username);
            return ResponseEntity.ok(profile);
        } catch (Exception e) {
            log.error("Error retrieving user profile: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error retrieving profile");
        }
    }

    /**
     * Update user profile
     * PUT /api/profile
     */
    @PutMapping
    public ResponseEntity<?> updateProfile(@Valid @RequestBody UserProfileDTO profileDTO,
                                          Authentication authentication) {
        try {
            String username = authentication.getName();
            UserProfileDTO updatedProfile = userService.updateUserProfile(username, profileDTO);
            log.info("User {} profile updated successfully", username);
            return ResponseEntity.ok(updatedProfile);
        } catch (Exception e) {
            log.error("Error updating user profile: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error updating profile");
        }
    }

    /**
     * Change user password
     * PUT /api/profile/change-password
     */
    @PutMapping("/change-password")
    public ResponseEntity<?> changePassword(@Valid @RequestBody ChangePasswordRequest request,
                                           Authentication authentication) {
        try {
            String username = authentication.getName();

            // Validate that new passwords match
            if (!request.getNewPassword().equals(request.getConfirmPassword())) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body("New password and confirm password do not match");
            }

            userService.changePassword(username, request.getOldPassword(), request.getNewPassword());
            log.info("User {} changed password successfully", username);
            return ResponseEntity.ok("Password changed successfully");

        } catch (IllegalArgumentException e) {
            log.error("Password change failed: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(e.getMessage());
        } catch (Exception e) {
            log.error("Error changing password: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error changing password");
        }
    }
}
