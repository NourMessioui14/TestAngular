import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Task } from '../../models/task.model';
import * as TaskActions from '../../store/actions/task.actions';

@Component({
  selector: 'app-task-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css'
})
export class TaskFormComponent implements OnInit {
  @Input() task: Task | null = null;
  @Output() close = new EventEmitter<void>();

  taskForm: FormGroup;
  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private store: Store
  ) {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', Validators.required],
      priority: [3, [Validators.required, Validators.min(1), Validators.max(5)]],
      dueDate: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    if (this.task) {
      this.isEditMode = true;
      this.taskForm.patchValue({
        title: this.task.title,
        description: this.task.description,
        priority: this.task.priority,
        dueDate: this.formatDate(this.task.dueDate)
      });
    }
  }

  onSubmit(): void {
    if (this.taskForm.valid) {
      const formValue = this.taskForm.value;
      
      if (this.isEditMode && this.task) {
        const updatedTask: Task = {
          ...this.task,
          title: formValue.title,
          description: formValue.description,
          priority: formValue.priority,
          dueDate: new Date(formValue.dueDate)
        };
        this.store.dispatch(TaskActions.updateTask({ task: updatedTask }));
      } else {
        const newTask = {
          title: formValue.title,
          description: formValue.description,
          priority: formValue.priority,
          dueDate: new Date(formValue.dueDate),
          completed: false
        };
        this.store.dispatch(TaskActions.addTask({ task: newTask }));
      }
      
      this.onClose();
    }
  }

  onClose(): void {
    this.close.emit();
  }

  private formatDate(date: Date): string {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
