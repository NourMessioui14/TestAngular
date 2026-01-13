import { createReducer, on } from '@ngrx/store';
import { AuthState } from '../../models/app-state.model';
import * as AuthActions from '../actions/auth.actions';

export const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
};

export const authReducer = createReducer(
  initialState,
  on(AuthActions.loginSuccess, (state, { user }) => ({
    ...state,
    user,
    isAuthenticated: true,
  })),
  on(AuthActions.logout, () => initialState)
);
