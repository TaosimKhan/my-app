import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const userCredentials = localStorage.getItem('USER_CREDENTIALS');
  if (userCredentials === null || userCredentials === 'null' || userCredentials === '') {
    const router = inject(Router);
    router.navigate(['/']);
    return false;
  }
  return true;
};
