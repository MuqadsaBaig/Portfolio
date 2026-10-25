import { HttpClient } from '@angular/common/http';
import { Injectable, computed, signal } from '@angular/core';
import { tap } from 'rxjs';
import { environment } from '../../environments/environment';

interface LoginResponse { accessToken: string; admin: { email: string; role: string }; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly key = 'portfolio_admin_token';
  private readonly tokenState = signal<string | null>(sessionStorage.getItem(this.key));
  readonly authenticated = computed(() => Boolean(this.tokenState()));
  constructor(private readonly http: HttpClient) {}
  token() { return this.tokenState(); }
  login(email: string, password: string) {
    return this.http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, { email, password }).pipe(
      tap(({ accessToken }) => { sessionStorage.setItem(this.key, accessToken); this.tokenState.set(accessToken); }),
    );
  }
  logout() { sessionStorage.removeItem(this.key); this.tokenState.set(null); }
}
