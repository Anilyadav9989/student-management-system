import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-form',
  imports: [FormsModule],
  template: `
    <h1>{{ id ? 'Edit student' : 'Add student' }}</h1>
    <form #f="ngForm" (ngSubmit)="save(f)" class="card">
      <label>Full name
        <input name="name" [(ngModel)]="model.name" required minlength="3" #name="ngModel">
      </label>
      @if (name.invalid && name.touched) { <small>Enter at least 3 characters.</small> }

      <label>Email
        <input name="email" type="email" [(ngModel)]="model.email" required pattern="[^@\\s]+@[^@\\s]+\\.[^@\\s]+" #email="ngModel">
      </label>
      @if (email.invalid && email.touched) { <small>Enter a valid email.</small> }

      <label>Course
        <select name="course" [(ngModel)]="model.course" required #course="ngModel">
          <option value="">Select a course</option>
          @for (c of courses; track c) { <option [value]="c">{{ c }}</option> }
        </select>
      </label>
      @if (course.invalid && course.touched) { <small>Choose a course.</small> }

      <label>Age
        <input name="age" type="number" [(ngModel)]="model.age" required min="16" max="100" step="1" #age="ngModel">
      </label>
      @if (age.touched && (age.invalid || !isWhole)) { <small>Enter a whole number from 16 to 100.</small> }

      <button class="btn" [disabled]="f.invalid || !isWhole">{{ id ? 'Save changes' : 'Add student' }}</button>
    </form>
  `
})
export class StudentForm {
  private service = inject(StudentService);
  private router = inject(Router);
  courses = ['Computer Science', 'Information Technology', 'Electronics', 'Mechanical', 'Civil'];
  id = Number(inject(ActivatedRoute).snapshot.queryParamMap.get('id'));
  model = { name: '', email: '', course: '', age: null as number | null };

  constructor() {
    const found = this.service.getById(this.id);
    if (found) this.model = { ...found };
    else this.id = 0;
  }

  get isWhole() { return Number.isInteger(this.model.age); }

  save(f: NgForm) {
    if (f.invalid || !this.isWhole) return;
    const data = { ...this.model, age: this.model.age! };
    if (this.id) this.service.update({ ...data, id: this.id });
    else this.service.add(data);
    this.router.navigate(['/students']);
  }
}
