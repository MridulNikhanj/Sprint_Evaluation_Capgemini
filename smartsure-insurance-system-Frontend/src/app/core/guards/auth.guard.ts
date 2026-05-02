import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.hasToken()) {
    return router.parseUrl('/login');
  }

  const requiredRole = route.data['role'] as string;
  if (requiredRole) {
    const userRole = authService.getRole();
    if (requiredRole !== userRole) {
      return router.parseUrl('/unauthorized');
    }
  }

  return true;
};
