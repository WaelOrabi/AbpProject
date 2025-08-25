import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, PreloadAllModules, withPreloading } from '@angular/router';
import { provideHttpClient, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { loggingInterceptor } from './core/interceptors/logging.interceptor';
import { CoreModule, CORE_OPTIONS } from '@abp/ng.core';

import { routes } from './app.routes';
import { environment } from '../environments/environment';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    importProvidersFrom(CoreModule.forRoot({
      environment,
      registerLocaleFn: () => Promise.resolve(),
    })),
    provideHttpClient(
      withInterceptorsFromDi(),
      withInterceptors([loggingInterceptor])
    ),
  ]
};