import { ApplicationConfig, provideZoneChangeDetection, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { routes } from './app.routes';
import { authReducer } from './store/reducers/auth.reducer';
import { tasksReducer } from './store/reducers/task.reducer';
import { AuthEffects } from './store/effects/auth.effects';
import { TaskEffects } from './store/effects/task.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    importProvidersFrom(FormsModule),
    provideStore({
      auth: authReducer,
      tasks: tasksReducer
    }),
    provideEffects([AuthEffects, TaskEffects]),
    provideStoreDevtools({ maxAge: 25 })
  ],
};
