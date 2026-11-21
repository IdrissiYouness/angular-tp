import { Component, computed, signal } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';

@Component({
  imports: [DatePipe,UpperCasePipe],
  selector: 'app-task',
  styleUrl: './task.css',
  templateUrl: './task.html',
})
export class Task {
  title = 'taskFlow';
  tasks = signal<{ id: number; title: string; dueDate: Date }[]>([
    {id:1,title:'defaultTodo',dueDate:new Date()}
  ]);
  count = computed(() => this.tasks().length);

  addTask() {
    const id = Date.now();
    this.tasks.update(tasks => [...tasks, {
      id,
      title: `Task ${this.count() + 1}`,
      dueDate: new Date(),
    }]);
  }

  clearTasks() {
    this.tasks.set([]);
  }
}
