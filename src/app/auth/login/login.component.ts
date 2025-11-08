import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  loginForm: FormGroup;
  errorMessage: string = '';

  constructor(private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      const credentials = this.loginForm.value;
      this.authService.login(credentials).subscribe({
        next: () => {
          const token = this.authService.getToken();
          if (!token) {
            this.errorMessage = 'No se recibió token. Intenta nuevamente.';
            this.router.navigate(['/login']);
            return;
          }

          const payload = JSON.parse(atob(token.split('.')[1]));
          const role = payload.role;
          console.log(role);
          
          if (role === 'admin') {
            this.router.navigate(['/dashboard']);
          } else if (role === 'doctor') {

            this.router.navigate(['/doctor-panel']);
          } else {
            this.router.navigate(['/unauthorized']);
          }
        },
        error: err => {
          this.errorMessage = err.error.message || 'Login failed. Please try again.';
        }
      });
    }
  }
}
