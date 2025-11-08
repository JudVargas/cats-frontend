import { Component } from '@angular/core';
import { AuthService } from '../auth/services/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  userEmail: string = '';

  constructor(private authService: AuthService) {
    // Aquí podrías decodificar el token para obtener datos del usuario
    const token = this.authService.getToken();
    if (token) {
      const payload = JSON.parse(atob(token.split('.')[1]));
      this.userEmail = payload.email; // Asumiendo que el token tiene un campo 'email'
    }
  }
}
