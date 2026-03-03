import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

const USER_KEY = 'wellness_user';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const stored = localStorage.getItem(USER_KEY);
  if (stored) return true;
  router.navigate(['/login']);
  return false;
};

export const adminGuard: CanActivateFn = () => {
  const router = inject(Router);
  try {
    const stored = localStorage.getItem(USER_KEY);
    if (stored) {
      const user = JSON.parse(stored);
      if (user.role === 'admin') return true;
    }
  } catch {}
  router.navigate(['/dashboard']);
  return false;
};
