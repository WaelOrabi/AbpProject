import { HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, finalize, tap } from 'rxjs/operators';

export const loggingInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> => {
  const started = Date.now();

  console.log('[HTTP] ▶', req.method, req.urlWithParams, req.body ?? '');

  return next(req).pipe(
    tap({
      next: (event) => {
      }
    }),
    catchError((err) => {
      console.error('[HTTP] ✖', req.method, req.urlWithParams, err);
      return throwError(() => err);
    }),
    finalize(() => {
      const ms = Date.now() - started;
      console.log('[HTTP] ✔', req.method, req.urlWithParams, `${ms}ms`);
    })
  );
};
