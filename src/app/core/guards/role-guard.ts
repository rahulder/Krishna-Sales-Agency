import { CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { inject } from '@angular/core';

export const roleGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  // const roles = route.data['role'];
  return auth.role?.toLowerCase() === route.data['role'].toLowerCase();
};
