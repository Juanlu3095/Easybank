import { Routes } from '@angular/router';
import { hasRoleGuard } from './guards/has-role-guard';
import { UserRole } from './contracts/common/userRole';

// https://stackoverflow.com/questions/43904085/angular-routing-is-it-possible-to-use-different-path-strings-for-different-la
export const urlRoutes = [
    
    // PUBLIC ROUTES

    {
        "en": "/",
        "es": "/"
    },
    {
        "en": "/legal-notice",
        "es": "/aviso-legal"
    },
    {
        "en": "/cookie-policy",
        "es": "/politica-de-cookies"
    },
    {
        "en": "/privacy-policy",
        "es": "/politica-de-privacidad"
    },
    {
        "en": "/privacy-policy",
        "es": "/politica-de-privacidad"
    },
    {
        "en": "/login",
        "es": "/iniciar-sesion"
    },
    {
        "en": "/register",
        "es": "/registro"
    },
    
    // DASHBOARD CLIENT

    {
        "en": "/dashboard/operation-receipt/:id",
        "es": "/dashboard/operation-receipt/:id"
    }

    // DASHBOARD ADMIN
]

export const routes: Routes = [

    // PUBLIC ROUTES

    {
        path: '',
        loadComponent: () => import('./pages/home/home').then((m) => m.Home)
    },
    {
        path: $localize`:@@legalNotice-route:legal-notice`,
        loadComponent: () => import('./pages/legal-notice/legal-notice').then((m) => m.LegalNotice)
    },
    {
        path: $localize`:@@cookiePolicy-route:cookie-policy`,
        loadComponent: () => import('./pages/cookie-policy/cookie-policy').then((m) => m.CookiePolicy)
    },
    {
        path: $localize`:@@privacyPolicy-route:privacy-policy`,
        loadComponent: () => import('./pages/privacy-policy/privacy-policy').then((m) => m.PrivacyPolicy)
    },
    {
        path: $localize`:@@login-route:login`,
        loadComponent: () => import('./pages/login/login').then((m) => m.Login)
    },
    {
        path: $localize`:@@register-route:register`,
        loadComponent: () => import('./pages/register/register').then((m) => m.Register)
    },

    // DASHBOARD CLIENT

    {
        path: $localize`:@@dc-home-route:client/dashboard`,
        loadComponent: () => import('./components/dashboard-client/dashboard-client').then((m) => m.DashboardClient), // Change this component for aside menu
        canActivateChild: [hasRoleGuard],
        data: {
            allowedRole: UserRole.CLIENT
        },
        children: [
            {
                path: "",
                loadComponent: () => import('./pages/dashboard/client/dc-home/dc-home').then((m) => m.DcHome)
            },
            {
                path: $localize`:@@operationReceipt-route:operation-receipt/:id`,
                loadComponent: () => import('./pages/dashboard/client/operation-receipt-pdf/operation-receipt-pdf').then((m) => m.OperationReceiptPdf)
            }
        ]
    },
    
    // DASHBOARD ADMIN

    {
        path: $localize`:@@da-home-route:admin/dashboard`,
        loadComponent: () => import('./components/dashboard-admin/dashboard-admin').then((m) => m.DashboardAdmin), // Change this component for aside menu
        canActivateChild: [hasRoleGuard],
        data: {
            allowedRole: UserRole.ADMIN
        },
        children: [
            {
                path: "",
                loadComponent: () => import('./pages/dashboard/admin/da-home/da-home').then((m) => m.DaHome),
            }
        ]
    },
];
