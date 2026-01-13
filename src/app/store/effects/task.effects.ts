import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { map, withLatestFrom } from 'rxjs/operators';
import { Task } from '../../models/task.model';
import * as TaskActions from '../actions/task.actions';
import { selectUser } from '../selectors/auth.selectors';

@Injectable()
export class TaskEffects {
  private actions$ = inject(Actions);
  private store = inject(Store);

  addTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.addTask),
      withLatestFrom(this.store.select(selectUser)), //l'ajout d'une tache avec l'utilisateur connecté 
      map(([{ task }, user]) => {
            //action    current user
        const newTask: Task = {
          ...task,
          id: this.generateId(),
          userId: user?.email || '',
          createdAt: new Date(),
        };
        return TaskActions.addTaskSuccess({ task: newTask });
      })
    )
  );

  updateTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.updateTask),
      map(({ task }) => TaskActions.updateTaskSuccess({ task }))
    )
  );

  deleteTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.deleteTask),
      map(({ id }) => TaskActions.deleteTaskSuccess({ id }))
    )
  );

  toggleTaskComplete$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.toggleTaskComplete),
      map(({ id }) => TaskActions.toggleTaskCompleteSuccess({ id }))
    )
  );

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
