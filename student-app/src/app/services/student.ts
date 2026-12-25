import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private students: Student[] = [];
  private nextId = 1;

  getAll(): Student[] { return this.students; }
  getById(id: number) { return this.students.find(s => s.id === id); }
  add(data: Omit<Student, 'id'>) { this.students = [...this.students, { ...data, id: this.nextId++ }]; }
  update(student: Student) { this.students = this.students.map(s => s.id === student.id ? student : s); }
  delete(id: number) { this.students = this.students.filter(s => s.id !== id); }
}
