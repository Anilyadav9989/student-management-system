package com.anil.sms;

import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

class StudentServiceTest {
    private StudentService service;

    @BeforeEach
    void setUp() {
        service = new StudentService(new StudentRepository(), new StudentValidator());
    }

    private Student addOne() {
        return service.add("Anil", "anil@example.com", "Civil", 21);
    }

    @Test
    void addsStudent() {
        Student s = addOne();
        assertEquals(s, service.get(s.id()));
    }

    @Test
    void updatesStudent() {
        Student s = addOne();
        service.update(s.id(), "Anil", "anil@example.com", "Mechanical", 22);
        assertEquals("Mechanical", service.get(s.id()).course());
    }

    @Test
    void deletesStudent() {
        service.delete(addOne().id());
        assertTrue(service.getAll().isEmpty());
    }

    @Test
    void rejectsBadInput() {
        assertThrows(IllegalArgumentException.class,
                () -> service.add("Anil", "bad", "Civil", 21));
    }
}
