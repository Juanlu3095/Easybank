import { inject } from '@angular/core';
import { AuthService } from '../services/api/auth.service';
import { map } from 'rxjs';
import { ActivatedRouteSnapshot, CanActivateChildFn, RouterStateSnapshot } from '@angular/router';

// https://v20.angular.dev/guide/routing/route-guards
// https://dev.to/akotech/control-de-acceso-basado-en-rolesrbac-en-angular-6gf
/**
 * Allows to check if logged user has the role from params.
 * @param {ActivatedRouteSnapshot} route The route properties in app.routes.
 * @param {RouterStateSnapshot} state The router current state.
 * @returns {boolean}
 */
export const hasRoleGuard: CanActivateChildFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const authService = inject(AuthService)
  const allowedRole = route.data?.["allowedRole"]
  
  // Suscription must be also returned:
  // https://stackoverflow.com/questions/50717424/implementing-canactivate-auth-guard-in-angular
  return authService.checkCredentials().pipe(
    map((response) => {
      return response.data.role === allowedRole
    })
  )
};
