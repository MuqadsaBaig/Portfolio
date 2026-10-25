import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../core/auth.service';

export const authGuard: CanActivateFn = () => inject(AuthService).authenticated() || inject(Router).createUrlTree(['/admin/login']);
