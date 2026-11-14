import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-task',
  styleUrl: './task.css',
  templateUrl: './task.html',
})
export class Task {
  title = 'taskFlow';
  canDelete = false;
  rename() {
    this.title = 'my Tasks';
    this.canDelete = true;
  }

  deleteTask() {
    this.title = 'No tasks';
    this.canDelete = false;
  }
}
