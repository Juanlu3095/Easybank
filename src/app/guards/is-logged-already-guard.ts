import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, RedirectCommand, Router, RouterStateSnapshot } from '@angular/router';
import { catchError, map, Observable, of } from 'rxjs';
import { AuthService } from '../services/api/auth.service';

/**
 * Redirects to dashboard in case user is already logged depending of user's role. Allows access when not.
 * @param {ActivatedRouteSnapshot} route The route properties in app.routes.
 * @param {RouterStateSnapshot} state The router current state.
 * @returns {Observable<boolean | RedirectCommand >}
 */
export const isLoggedAlreadyGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | RedirectCommand> => {
  const router = inject(Router)
  const authService = inject(AuthService)
  const adminDashboard = router.parseUrl("/admin/dashboard")
  const clientDasboard = router.parseUrl("/client/dashboard")

  // https://medium.com/@davidepassafaro/redirecting-guards-and-resolvers-in-angular-v18-with-redirectcommand-7313100f85b0
  return authService.checkCredentials().pipe(
    map((response) => {
      const userRole = response.data?.role

      // If there is no credentials, allows access to login page
      if(userRole === null || userRole === undefined){
        return true
      }

      // Redirects to dashboard depending on user role
      switch(response.data?.role){
        case "ADMIN":
          return new RedirectCommand(adminDashboard, { skipLocationChange: true });
        default:
          return new RedirectCommand(clientDasboard, { skipLocationChange: true });
      }
    }),
    catchError((error) => {
      // If there is no credentials, user go to login
      return of(true)
    })
  )
  
};
