import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})

export class AuthGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}
  /**
   * Método que decide si se puede activar la ruta.
   * Si el usuario está autenticado, permite el acceso.
   * Si no, redirige al login.
   */
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {
    if (this.authService.isAuthenticated()) {
      return true; // Usuario autenticado, permite el acceso
    }

    // Usuario no autenticado, redirige al login
    return this.router.createUrlTree(['/login']);
  }
};
