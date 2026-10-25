import { Component, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../core/auth.service';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <main id="main-content" class="admin-page shell">
      <a routerLink="/" class="back-link">← Portfolio</a>
      <section class="login-panel">
        <div><span class="admin-label">Protected workspace</span><h1>Admin sign in</h1><p>Manage portfolio content with server-validated authentication.</p></div>
        <form [formGroup]="form" (ngSubmit)="submit()">
          <label>Email<input type="email" formControlName="email" autocomplete="username"></label>
          <label>Password<input type="password" formControlName="password" autocomplete="current-password"></label>
          @if (error()) { <p class="form-message error" role="alert">{{ error() }}</p> }
          <button class="button primary" [disabled]="loading()">{{ loading() ? 'Signing in…' : 'Sign in' }}</button>
        </form>
      </section>
    </main>
  `,
})
export class LoginComponent {
  readonly loading = signal(false); readonly error = signal('');
  readonly form;
  constructor(private readonly fb: FormBuilder, private readonly auth: AuthService, private readonly router: Router) {
    this.form = fb.nonNullable.group({ email: ['', [Validators.required, Validators.email]], password: ['', [Validators.required, Validators.minLength(8)]] });
  }
  submit() {
    this.form.markAllAsTouched(); if (this.form.invalid || this.loading()) return;
    this.loading.set(true); this.error.set('');
    const { email, password } = this.form.getRawValue();
    this.auth.login(email, password).pipe(finalize(() => this.loading.set(false))).subscribe({ next: () => void this.router.navigateByUrl('/admin'), error: () => this.error.set('Sign-in failed. Check your credentials and confirm the API is running.') });
  }
}
