import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { AuthInterceptor } from './core/auth.interceptor';
import { errorInterceptor } from './core/error.intercepator';
import { catchError, of } from 'rxjs';
import { AuthCustomService } from './core/auth/auth-custom.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([errorInterceptor, AuthInterceptor])),
    provideRouter(routes, withComponentInputBinding()),
    provideAppInitializer(() => {
    const auth = inject(AuthCustomService);
    return auth.refresh().pipe(catchError(() => of(null)));
  }),
  ]
};
