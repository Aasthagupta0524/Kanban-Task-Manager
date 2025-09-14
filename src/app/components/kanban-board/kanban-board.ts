import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


interface Task {
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High';
  date: string;
}

@Component({
  selector: 'app-kanban-board',
  templateUrl: './kanban-board.html',
  imports: [CommonModule,FormsModule],
  styleUrls: ['./kanban-board.css']
})
export class KanbanBoard {

  // Task lists for each column
  todo: Task[] = [];
  inProgress: Task[] = [];
  done: Task[] = [];

  // Popup form controls
  showTaskForm = false;
  activeColumn: 'todo' | 'inProgress' | 'done' = 'todo';

  newTaskTitle = '';
  newTaskDesc = '';
  newTaskPriority: 'Low' | 'Medium' | 'High' = 'Low';

  // Open the form for specific column
  openTaskForm(column: 'todo' | 'inProgress' | 'done') {
    this.activeColumn = column;
    this.showTaskForm = true;
  }

  // Close form
  closeTaskForm() {
    this.showTaskForm = false;
    this.newTaskTitle = '';
    this.newTaskDesc = '';
    this.newTaskPriority = 'Low';
  }

  // Add task to active column
  addTask() {
    if (!this.newTaskTitle.trim()) return;

    const newTask: Task = {
      title: this.newTaskTitle,
      description: this.newTaskDesc,
      priority: this.newTaskPriority,
      date: new Date().toLocaleDateString()
    };

    if (this.activeColumn === 'todo') this.todo.push(newTask);
    if (this.activeColumn === 'inProgress') this.inProgress.push(newTask);
    if (this.activeColumn === 'done') this.done.push(newTask);

    this.closeTaskForm();
  }
}