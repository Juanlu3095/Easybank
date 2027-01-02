import { inject } from '@angular/core';
import { AuthService } from '../services/api/auth.service';
import { catchError, map, Observable, of } from 'rxjs';
import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

// https://v20.angular.dev/guide/routing/route-guards
// https://dev.to/akotech/control-de-acceso-basado-en-rolesrbac-en-angular-6gf
/**
 * Allows to check if logged user has the role from params.
 * @param {ActivatedRouteSnapshot} route The route properties in app.routes.
 * @param {RouterStateSnapshot} state The router current state.
 * @returns {Observable<boolean | UrlTree>}
 */
export const hasRoleGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> => {
  const authService = inject(AuthService)
  const router = inject(Router)
  const allowedRole = route.data?.["allowedRole"] ?? null;

  if(allowedRole == null) return of(false);
  
  // Suscription must be also returned:
  // https://stackoverflow.com/questions/50717424/implementing-canactivate-auth-guard-in-angular
  return authService.checkCredentials().pipe(
    map((response) => {
      const clientRole = response.data?.role // data? means data can be null

      if(clientRole == null || clientRole == undefined){
        // https://juri.dev/blog/2018/11/better-route-guard-redirects/
        // UrlTree adds prioritization to parent route, in other words, in case a child fails and parent still don't resolves, it will wait for
        // the parent.
        return router.createUrlTree(["/login"])
      }

      // Saves user information in session storage when user has credentials. This way, the app will have access to user's data
      // after closing window as long as credentials don't expire.
      // There is only need for this ONLY if user is allowed to access any dashboard, client or admin.
      sessionStorage.setItem("_easy_user", JSON.stringify(response.data))

      // Should redirect to one or another dashboard according to role, and to login page if there is no credentials
      if(clientRole !== allowedRole){
        // Still needs to handle translations
        // For each segment, angular adds a "/"
        return router.createUrlTree(["/", clientRole.toLocaleLowerCase(), "dashboard"])
      }

      return response.data?.role === allowedRole
    }),
    catchError((error: HttpErrorResponse) => {
      // When there is no JWT cookie
      if(error.status === 401){
        return of(router.createUrlTree(["/login"]));
      }
      return of(false)
    })
  )
};
