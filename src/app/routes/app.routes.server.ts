import { RenderMode, ServerRoute } from '@angular/ssr';
import { urlRoutes } from './app.routes';

// https://angular.dev/guide/routing/rendering-strategies
export const serverRoutes: ServerRoute[] = [

  // PUBLIC ROUTES

  {
    path: '',
    renderMode: RenderMode.Prerender
  },
  {
    path: $localize`:@@legalNotice-route:${urlRoutes.legalNotice.en}`,
    renderMode: RenderMode.Prerender
  },
  {
    path: $localize`:@@cookiePolicy-route:${urlRoutes.cookiePolicy.en}`,
    renderMode: RenderMode.Prerender
  },
  {
    path: $localize`:@@privacyPolicy-route:${urlRoutes.privacyPolicy.en}`,
    renderMode: RenderMode.Prerender
  },
  {
    path: $localize`:@@login-route:${urlRoutes.login.en}`,
    renderMode: RenderMode.Prerender
  },
  {
    path: $localize`:@@register-route:${urlRoutes.register.en}`,
    renderMode: RenderMode.Prerender
  },
  {
    path: $localize`:@@activateUser-route:${urlRoutes.activateUser.en}`,
    renderMode: RenderMode.Client
  },

  // DASHBOARD CLIENT

  {
    path: $localize`:@@dc-home-route:${urlRoutes.clientDashboard.en}`,
    renderMode: RenderMode.Client
  },
  {
    path: $localize`:@@operationReceipt-route:${urlRoutes.clientDashboard.en}/${urlRoutes.operationReceipt.en}`,
    renderMode: RenderMode.Client
  },

  // DASHBOARD ADMIN

  {
    path: $localize`:@@da-home-route:${urlRoutes.adminDashboard.en}`,
    renderMode: RenderMode.Client
  }

];
