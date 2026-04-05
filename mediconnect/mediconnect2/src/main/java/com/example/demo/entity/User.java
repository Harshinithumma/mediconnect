package com.example.demo.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "users") // ✅ FIXED (was "user")
public class User {

    public enum Role {
        PATIENT, DOCTOR, RECEPTIONIST
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    private Role role;

    private String name;
    private String fullName;
    private Integer age;
    private String gender;
    private String email;
    private String phone;
    private String password;
    private String hospitalName;

    // Getters and Setters
}