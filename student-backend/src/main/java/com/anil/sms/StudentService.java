package com.anil.sms;

import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class StudentService {
    private final StudentRepository repository;
    private final StudentValidator validator;

    // Constructor injection: Spring passes in both beans
    public StudentService(StudentRepository repository, StudentValidator validator) {
        this.repository = repository;
        this.validator = validator;
    }

    public Student add(String name, String email, String course, int age) {
        validator.validate(name, email, course, age);
        return repository.save(new Student(repository.nextId(), name, email, course, age));
    }

    public Student get(int id) {
        return repository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Student not found: " + id));
    }

    public List<Student> getAll() { return repository.findAll(); }

    public Student update(int id, String name, String email, String course, int age) {
        get(id);
        validator.validate(name, email, course, age);
        return repository.save(new Student(id, name, email, course, age));
    }

    public void delete(int id) {
        if (!repository.deleteById(id))
            throw new IllegalArgumentException("Student not found: " + id);
    }
}
