import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const rolesPermitidos: string[] = route.data['roles'];
    
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return false;
    }

    const unparsedUser = this.authService.getUser();
    if (!unparsedUser) {
      this.router.navigate(['/login']);
      return false;
    }

    // Adaptado a la respuesta del enum Admin, Profesor, Estudiante
    const rolActual = unparsedUser.rol.toLowerCase();

    // Verificamos si los roles de la ruta incluyen el rol actual en minuscula
    if (rolesPermitidos.some(rol => rol.toLowerCase() === rolActual)) {
      return true;
    }

    // Redirigir si no tiene permisos
    this.router.navigate(['/dashboard']);
    return false;
  }
}
