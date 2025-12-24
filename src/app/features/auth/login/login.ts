import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  fb = inject(FormBuilder);
  auth = inject(AuthService);
  router = inject(Router);

  form = this.fb.group({
    email: ['', [Validators.required]],
    password: ['', [Validators.required]],
    role: ['admin'],
  });

  submit() {
    if (this.form.invalid) {
      return;
    }

    this.auth
      .login(
        this.form.value.email as string,
        this.form.value.password as string,
        this.form.value.role as string
      )
      .subscribe({
        next: (res) => {
          this.router.navigateByUrl('/admin/dashboard');
        },
        error: (err) => {
          alert('Login failed. Please check your credentials.');
        },
      });
  }
}
