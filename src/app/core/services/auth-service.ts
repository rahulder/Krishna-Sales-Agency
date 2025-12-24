import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environment';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private API_KEY = environment.firebase.apiKey;

  http = inject(HttpClient);

  login(email: string, password: string, role?: string) {
    const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${this.API_KEY}`;

    return this.http
      .post<any>(url, {
        email,
        password,
        returnSecureToken: true,
      })
      .pipe(
        tap((res) => {
          localStorage.setItem('token', res?.idToken);
          localStorage.setItem('user', role || 'Admin');
        })
      );
  }

  logout() {
    localStorage.clear();
  }

  isLoggedIn() {
    return !!localStorage.getItem('token');
  }

  get role() {
    return localStorage.getItem('user');
  }
}
