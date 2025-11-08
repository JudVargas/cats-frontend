import { Component } from '@angular/core';
import { AuthService } from '../../auth/services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})

export class NavbarComponent {
  userEmail: string = '';
  constructor(private authService: AuthService) {
    // Aquí podrías decodificar el token para obtener datos del usuario
    const token = this.authService.getToken();
    if (token) {
      const payload = JSON.parse(atob(token.split('.')[1]));
      this.userEmail = payload.email; // Asumiendo que el token tiene un campo 'email'
    }
  }
  logout(): void {
    this.authService.logout(); // Elimina el token y redirige al login
  }
}
