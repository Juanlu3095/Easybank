import { RenderMode, ServerRoute } from '@angular/ssr';

// https://angular.dev/guide/routing/rendering-strategies
export const serverRoutes: ServerRoute[] = [

  // PUBLIC ROUTES

  {
    path: '',
    renderMode: RenderMode.Prerender
  },
  {
    path: $localize`:@@legalNotice-route:legal-notice`,
    renderMode: RenderMode.Prerender
  },
  {
    path: $localize`:@@cookiePolicy-route:cookie-policy`,
    renderMode: RenderMode.Prerender
  },
  {
    path: $localize`:@@privacyPolicy-route:privacy-policy`,
    renderMode: RenderMode.Prerender
  },
  {
    path: $localize`:@@login-route:login`,
    renderMode: RenderMode.Prerender
  },
  {
    path: $localize`:@@register-route:register`,
    renderMode: RenderMode.Prerender
  },

  // DASHBOARD CLIENT

  {
    path: $localize`:@@dc-home-route:client/dashboard`,
    renderMode: RenderMode.Client
  },
  {
    path: $localize`:@@operationReceipt-route:client/dashboard/operation-receipt/:id`,
    renderMode: RenderMode.Client
  },

  // DASHBOARD ADMIN

  {
    path: $localize`:@@da-home-route:admin/dashboard`,
    renderMode: RenderMode.Client
  }

];
