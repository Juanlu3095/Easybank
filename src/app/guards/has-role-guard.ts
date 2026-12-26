import { inject } from '@angular/core';
import { AuthService } from '../services/api/auth.service';
import { catchError, map, Observable, of } from 'rxjs';
import { ActivatedRouteSnapshot, CanActivateChildFn, Router, RouterStateSnapshot } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

// https://v20.angular.dev/guide/routing/route-guards
// https://dev.to/akotech/control-de-acceso-basado-en-rolesrbac-en-angular-6gf
/**
 * Allows to check if logged user has the role from params.
 * @param {ActivatedRouteSnapshot} route The route properties in app.routes.
 * @param {RouterStateSnapshot} state The router current state.
 * @returns {Observable<boolean>}
 */
export const hasRoleGuard: CanActivateChildFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> => {
  const authService = inject(AuthService)
  const router = inject(Router)
  const allowedRole = route.data?.["allowedRole"] ?? null;

  if(allowedRole == null) return of(false);
  
  // Suscription must be also returned:
  // https://stackoverflow.com/questions/50717424/implementing-canactivate-auth-guard-in-angular
  return authService.checkCredentials().pipe(
    map((response) => {
      const clientRole = response.data?.role // data? means data can be null

      // Should redirect to one or another dashboard according to role, and to login page if there is no credentials
      if(clientRole !== allowedRole){
        // Still needs to handle translations
        router.navigateByUrl(`/${clientRole.toLowerCase()}/dashboard`)
      }

      return response.data?.role === allowedRole
    }),
    catchError((error: HttpErrorResponse) => {
      // When there is no JWT cookie
      if(error.status === 401){
        router.navigateByUrl("/login")
      }
      return of(false)
    })
  )
};
