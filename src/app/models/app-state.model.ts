import { Task } from './task.model';
import { User } from './user.model';

export interface AppState {
  auth: AuthState;
  tasks: TasksState;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface TasksState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
}
