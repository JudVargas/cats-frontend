import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  registerForm: FormGroup;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    // Inicializa el formulario de registro aquí
    this.registerForm = this.fb.group({
      name: ['', Validators.required], // Campo de nombre obligatorio
      email: ['', [Validators.required, Validators.email]], // Campo de email obligatorio y con formato de email
      password: ['', [Validators.required, Validators.minLength(6)]] // Campo de contraseña obligatorio con longitud mínima
    });    
  }
   /**
   * Envía los datos al backend si el formulario es válido.
   * Maneja errores y redirige si el registro es exitoso.
   */
  onSubmit(): void {
    if (this.registerForm.valid) {
      const data = this.registerForm.value;
      this.authService.register(data).subscribe({
        next: () => {
          // Registro exitoso, redirige al login
          this.router.navigate(['/login']);
        },
        error: (err) => {
          // Maneja errores de registro
          this.errorMessage = err.error.message || 'Error en el registro. Inténtalo de nuevo.';
        }
      });
    }
  }

}
