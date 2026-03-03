import { HttpInterceptorFn } from '@angular/common/http';

const USER_KEY = 'wellness_user';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  try {
    const stored = localStorage.getItem(USER_KEY);
    if (stored) {
      const user = JSON.parse(stored);
      const userId = user.id || user._id;
      if (userId) {
        const cloned = req.clone({
          setHeaders: { 'x-user-id': String(userId) }
        });
        return next(cloned);
      }
    }
  } catch {}
  return next(req);
};
