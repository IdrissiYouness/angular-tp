import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { UpperCasePipe } from '@angular/common';

@Component({
  imports: [DatePipe,UpperCasePipe],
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


  tasks = [
    { id: 0, title: "t1" ,dueDate:"13-11-2026"},
    { id : 1, title:"t2" ,dueDate:"18-11-2026"}
  ]
}
