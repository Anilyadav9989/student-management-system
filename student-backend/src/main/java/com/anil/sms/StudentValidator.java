package com.anil.sms;

import org.springframework.stereotype.Component;

@Component
public class StudentValidator {
    public void validate(String name, String email, String course, int age) {
        if (name == null || name.trim().length() < 3)
            throw new IllegalArgumentException("Name needs at least 3 characters");
        if (email == null || !email.matches("[^@\\s]+@[^@\\s]+\\.[^@\\s]+"))
            throw new IllegalArgumentException("Invalid email");
        if (course == null || course.isBlank())
            throw new IllegalArgumentException("Course is required");
        if (age < 16 || age > 100)
            throw new IllegalArgumentException("Age must be 16 to 100");
    }
}
