package com.anil.sms;

import java.util.*;
import org.springframework.stereotype.Repository;

@Repository
public class StudentRepository {
    private final Map<Integer, Student> students = new LinkedHashMap<>();
    private int nextId = 1;

    public int nextId() { return nextId++; }
    public Student save(Student s) { students.put(s.id(), s); return s; }
    public Optional<Student> findById(int id) { return Optional.ofNullable(students.get(id)); }
    public List<Student> findAll() { return new ArrayList<>(students.values()); }
    public boolean deleteById(int id) { return students.remove(id) != null; }
}
