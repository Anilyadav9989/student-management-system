package com.anil.sms;

import org.springframework.context.annotation.AnnotationConfigApplicationContext;

public class Main {
    public static void main(String[] args) {
        try (var context = new AnnotationConfigApplicationContext(AppConfig.class)) {
            StudentService service = context.getBean(StudentService.class);

            Student s = service.add("Anil", "anil@example.com", "Computer Science", 21);
            System.out.println("Added: " + s);
            System.out.println("All: " + service.getAll());
            System.out.println("Updated: " + service.update(s.id(), "Anil", "anil@example.com", "Information Technology", 22));
            service.delete(s.id());
            System.out.println("After delete: " + service.getAll());

            try {
                service.add("A", "bad", "", 5);
            } catch (IllegalArgumentException e) {
                System.out.println("Validation: " + e.getMessage());
            }
        }
    }
}
