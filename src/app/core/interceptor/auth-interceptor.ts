import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  return next(
    req.clone({
      setHeaders: token
        ? {
            Authorization: token ? `Bearer ${token}` : '',
          }
        : {},
    })
  );
};
