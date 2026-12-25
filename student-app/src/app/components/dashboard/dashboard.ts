import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  template: `
    <h1>Dashboard</h1>
    <div class="stats">
      <div class="card"><strong>{{ students.length }}</strong>Total students</div>
      <div class="card"><strong>{{ courses }}</strong>Active courses</div>
      <div class="card"><strong>{{ averageAge }}</strong>Average age</div>
    </div>
    <a class="btn" routerLink="/add-student">Add student</a>
    <a class="btn plain" routerLink="/students">View students</a>
  `
})
export class Dashboard {
  students = inject(StudentService).getAll();
  courses = new Set(this.students.map(s => s.course)).size;
  averageAge = this.students.length
    ? Math.round(this.students.reduce((sum, s) => sum + s.age, 0) / this.students.length)
    : 0;
}
