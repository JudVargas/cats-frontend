import { HttpInterceptor,
    HttpRequest,
    HttpHandler,
    HttpEvent
 } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AuthService } from "src/app/auth/services/auth.service";

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  // Implementación del interceptor de autenticación
  constructor(private authService: AuthService) {}
  
  /**
   * Intercepta todas las peticiones HTTP salientes.
   * Si hay un token JWT disponible, lo agrega al encabezado Authorization.
   */
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = this.authService.getToken(); // Obtiene el token del servicio de autenticación

    if (token) {
        // Clona la solicitud y agrega el encabezado Authorization
        const authReq = req.clone({
            headers: req.headers.set('Authorization', `Bearer ${token}`)
            });

        return next.handle(authReq); // Continúa con la solicitud modificada
    }

    return next.handle(req); // Continúa con la solicitud original si no hay token
  }
}