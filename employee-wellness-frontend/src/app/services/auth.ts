import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService, User } from './api';
import { Observable, tap } from 'rxjs';

const USER_KEY = 'wellness_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private userSignal = signal<User | null>(null);
  user = this.userSignal.asReadonly();
  isLoggedIn = computed(() => !!this.userSignal());

  constructor(private api: ApiService, private router: Router) {
    this.loadUser();
  }

  loadUser() {
    try {
      const stored = localStorage.getItem(USER_KEY);
      if (stored) {
        this.userSignal.set(JSON.parse(stored) as User);
      }
    } catch {
      localStorage.removeItem(USER_KEY);
    }
  }

  // Login — sets user then navigates
  login(email: string, password: string): Observable<{ user: User }> {
    return this.api.login(email, password).pipe(
      tap((res) => {
        this.setUser(res.user);
        this.router.navigate(['/dashboard']);
      })
    );
  }

  // Register — saves user but does NOT navigate (let the component handle it)
  register(data: { name: string; email: string; password: string; role?: string }): Observable<{ user: User }> {
    return this.api.register(data).pipe(
      tap((res) => {
        this.setUser(res.user);
        // Navigation handled by Register component after showing success message
      })
    );
  }

  private setUser(u: User) {
    const user = { ...u, id: u.id || u._id, _id: u._id || u.id };
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    this.userSignal.set(user);
  }

  logout() {
    localStorage.removeItem(USER_KEY);
    this.userSignal.set(null);
    this.router.navigate(['/login']);
  }

  getUserId(): string | null {
    const u = this.userSignal();
    return u?.id || u?._id || null;
  }

  isAdmin(): boolean {
    return this.userSignal()?.role === 'admin';
  }
}
