import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})

export class AuthService {
  // private apiUrl = 'https://nest-api-res.onrender.com/api/v1/auth';
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient, private router: Router) { }

    /**
   * Envía las credenciales al backend y guarda el token si es exitoso.
   * @param credentials email y password
   */
  login(credentials: { email: string; password: string }): Observable<{ token: string }> {
    
    return this.http.post<{ token: string }>(`${this.apiUrl}/auth/login`, credentials).pipe(
      tap(response => {
        localStorage.setItem('token', response.token); // Guarda el token para futuras peticiones en localstorage
      })
    );
  }

  /**
   * Envía los datos de registro al backend.
   * @param data nombre, email y password
   */
  register(data: { name: string; email: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/register`, data);
  }

  /**
   * Elimina el token y redirige al login.
   */
  logout(): void {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  /**
   * Verifica si el usuario está autenticado.
   */
  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  /**
   * Obtiene el token actual.
   */
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  /**
   * Obtiene el Rol.
   */
  getUserRole(): string | null {
    const token = this.getToken();
    if (!token) return null;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.role || null;
    } catch {
      return null;
    }
  }

}
