import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-list',
  imports: [FormsModule, RouterLink],
  template: `
    <h1>Students</h1>
    <input type="search" [(ngModel)]="query" placeholder="Search by name, email or course" aria-label="Search students">
    <div class="scroll">
      <table>
        <tr><th>ID</th><th>Name</th><th>Email</th><th>Course</th><th>Age</th><th>Actions</th></tr>
        @for (s of filtered; track s.id) {
          <tr>
            <td>{{ s.id }}</td><td>{{ s.name }}</td><td>{{ s.email }}</td><td>{{ s.course }}</td><td>{{ s.age }}</td>
            <td>
              <button class="link" (click)="selected = s">View</button>
              <a class="link" routerLink="/add-student" [queryParams]="{ id: s.id }">Edit</a>
              <button class="link danger" (click)="remove(s)">Delete</button>
            </td>
          </tr>
        } @empty {
          <tr><td colspan="6">No students found. Add one from “Add student”.</td></tr>
        }
      </table>
    </div>
    @if (selected) {
      <div class="card">
        <h2>{{ selected.name }}</h2>
        <p>ID {{ selected.id }}, {{ selected.email }}</p>
        <p>{{ selected.course }}, age {{ selected.age }}</p>
        <button class="btn plain" (click)="selected = undefined">Close</button>
      </div>
    }
  `
})
export class StudentList {
  private service = inject(StudentService);
  query = '';
  selected?: Student;

  get filtered() {
    const q = this.query.trim().toLowerCase();
    return this.service.getAll().filter(s =>
      [s.name, s.email, s.course].some(v => v.toLowerCase().includes(q)));
  }

  remove(s: Student) {
    if (!confirm(`Delete ${s.name}?`)) return;
    this.service.delete(s.id);
    if (this.selected?.id === s.id) this.selected = undefined;
  }
}
