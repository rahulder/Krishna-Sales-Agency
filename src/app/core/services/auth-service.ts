import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private _user = signal<any>(null);

  login(user: any) {
    localStorage.setItem('token', 'dummy-token');
    localStorage.setItem('user', user.role);
    this._user.set(user);
    return;
  }

  logout() {
    localStorage.clear();
    this._user.set(null);
  }

  isLoggedIn() {
    return !!localStorage.getItem('token');
  }

  get role() {
    return localStorage.getItem('user');
  }
}
