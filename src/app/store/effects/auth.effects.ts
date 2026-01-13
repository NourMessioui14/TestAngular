import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { map, withLatestFrom } from 'rxjs/operators';
import * as AuthActions from '../actions/auth.actions';
import * as TaskActions from '../actions/task.actions';
import { selectUser } from '../selectors/auth.selectors';

@Injectable()
export class AuthEffects {
  private actions$ = inject(Actions); //stream de toutes les actions
  private store = inject(Store);

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      map(({ email }) =>
        AuthActions.loginSuccess({ user: { email } }) // transformer l'action de login en loginSuccess 
      )
    )
  );

  logout$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.logout), //effacer les tasks lors du logout
      map(() => TaskActions.clearTasks())
    )
  );
}
