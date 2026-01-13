import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { Task } from '../../models/task.model';
import { TaskItemComponent } from '../task-item/task-item.component';
import { TaskFormComponent } from '../task-form/task-form.component';
import * as TaskActions from '../../store/actions/task.actions';
import * as AuthActions from '../../store/actions/auth.actions';
import { selectActiveTasks, selectCompletedTasks } from '../../store/selectors/task.selectors';
import { selectUser } from '../../store/selectors/auth.selectors';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule, TaskItemComponent, TaskFormComponent],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent implements OnInit {
  activeTasks$: Observable<Task[]>;
  completedTasks$: Observable<Task[]>;
  user$: Observable<any>;
  showForm = false;
  editingTask: Task | null = null;

  constructor(
    private store: Store,
    private router: Router
  ) {
    this.activeTasks$ = this.store.select(selectActiveTasks);
    this.completedTasks$ = this.store.select(selectCompletedTasks);
    this.user$ = this.store.select(selectUser);
  }

  ngOnInit(): void {}

  onAddTask(): void {
    this.editingTask = null;
    this.showForm = true;
  }

  onEditTask(task: Task): void {
    this.editingTask = task;
    this.showForm = true;
  }

  onDeleteTask(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      this.store.dispatch(TaskActions.deleteTask({ id }));
    }
  }

  onToggleComplete(id: string): void {
    this.store.dispatch(TaskActions.toggleTaskComplete({ id }));
  }

  onFormClose(): void {
    this.showForm = false;
    this.editingTask = null;
  }

  onLogout(): void {
    this.store.dispatch(AuthActions.logout());
    this.router.navigate(['/login']);
  }
}
