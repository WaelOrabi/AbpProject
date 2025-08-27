import { Injectable, signal, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _isAuthenticated = signal<boolean>(!!localStorage.getItem('access_token'));
  isAuthenticated = this._isAuthenticated.asReadonly();

  private readonly tokenEndpoint = '/connect/token'; 
  private readonly clientId = 'TodoApp_App';
  private readonly scope = 'openid profile email roles TodoApp offline_access';

  private http = inject(HttpClient);

  login(username: string, password: string): Observable<void> {
    const body = new HttpParams()
      .set('grant_type', 'password')
      .set('client_id', this.clientId)
      .set('scope', this.scope)
      .set('username', username)
      .set('password', password);

    return this.http.post<any>(this.tokenEndpoint, body, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    }).pipe(
      tap(res => {
        localStorage.setItem('access_token', res.access_token);
        if (res.refresh_token) localStorage.setItem('refresh_token', res.refresh_token);
        this._isAuthenticated.set(true);
      }),
      tap(() => void 0)
    );
  }

  logout(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    this._isAuthenticated.set(false);
  }

  getAccessToken(): string | null {
    return localStorage.getItem('access_token');
  }
}
