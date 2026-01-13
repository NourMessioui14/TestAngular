import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TasksState } from '../../models/app-state.model';

export const selectTasksState = createFeatureSelector<TasksState>('tasks');

export const selectAllTasks = createSelector(
  selectTasksState,
  (state: TasksState) => state.tasks
);

export const selectActiveTasks = createSelector(
  selectAllTasks,
  (tasks) => tasks.filter((task) => !task.completed)
);

export const selectCompletedTasks = createSelector(
  selectAllTasks,
  (tasks) => tasks.filter((task) => task.completed)
);
