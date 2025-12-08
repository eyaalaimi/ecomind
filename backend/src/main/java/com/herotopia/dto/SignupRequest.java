package com.herotopia.dto;

import com.herotopia.entity.Role;
import lombok.Data;

@Data
public class SignupRequest {
    private String username;
    private String email;
    private String password;
    private Role role;
}
