package com.example.demo.dto;

import com.example.demo.model.enums.Role;
import lombok.Data;

@Data
public class UserUpdateRequest {
    private String email;
    private String username;
    private Role role;
    private Boolean enabled;
}
