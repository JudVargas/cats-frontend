import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree {
    const expectedRole = route.data['roles'] as string[];
    const userRole = this.authService.getUserRole(); 

    if (userRole && expectedRole.includes(userRole)) {
      return true; // El usuario tiene el rol esperado
    }
    // Redirige a una página de acceso denegado o al login
    return this.router.createUrlTree(['/unauthorized']);
  }
};
