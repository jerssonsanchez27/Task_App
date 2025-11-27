import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-task-input',
  templateUrl: './task-input.component.html',
  styleUrls: ['./task-input.component.css']
})
export class TaskInputComponent {

  newTask: string = "";

  @Output() taskAdded = new EventEmitter<string>();

  sendTask() {
    if (this.newTask.trim().length === 0) return;

    this.taskAdded.emit(this.newTask);

    this.newTask = "";
  }
}
