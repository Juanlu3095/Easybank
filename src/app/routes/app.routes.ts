import { Routes } from '@angular/router';
import { hasRoleGuard } from '../guards/has-role-guard';
import { UserRole } from '../contracts/common/userRole';
import { isLoggedAlreadyGuard } from '../guards/is-logged-already-guard';

// https://stackoverflow.com/questions/43904085/angular-routing-is-it-possible-to-use-different-path-strings-for-different-la
export const urlRoutes = {
    
    // PUBLIC ROUTES

    home: {
        "en": "",
        "es": ""
    },

    legalNotice: {
        "en": "legal-notice",
        "es": "aviso-legal"
    },

    cookiePolicy: {
        "en": "cookie-policy",
        "es": "politica-de-cookies"
    },

    privacyPolicy: {
        "en": "privacy-policy",
        "es": "politica-de-privacidad"
    },

    login: {
        "en": "login",
        "es": "iniciar-sesion"
    },

    register: {
        "en": "register",
        "es": "registro"
    },

    activateUser: {
        "en": "activate-user/:code",
        "es": "activar-usuario/:code"
    },
    
    // DASHBOARD CLIENT

    clientDashboard: {
        "en": "client/dashboard",
        "es": "cliente/panel-de-control"
    },

    operationReceipt: {
        "en": "operation-receipt/:id",
        "es": "comprobante/:id"
    },

    // DASHBOARD ADMIN
    adminDashboard: {
        "en": "admin/dashboard",
        "es": "admin/panel-de-control"
    },
}

export const routes: Routes = [

    // PUBLIC ROUTES

    {
        path: '',
        loadComponent: () => import('../pages/home/home').then((m) => m.Home)
    },
    {
        path: $localize`:@@legalNotice-route:${urlRoutes.legalNotice.en}`,
        loadComponent: () => import('../pages/legal-notice/legal-notice').then((m) => m.LegalNotice)
    },
    {
        path: $localize`:@@cookiePolicy-route:${urlRoutes.cookiePolicy.en}`,
        loadComponent: () => import('../pages/cookie-policy/cookie-policy').then((m) => m.CookiePolicy)
    },
    {
        path: $localize`:@@privacyPolicy-route:${urlRoutes.privacyPolicy.en}`,
        loadComponent: () => import('../pages/privacy-policy/privacy-policy').then((m) => m.PrivacyPolicy)
    },
    {
        path: $localize`:@@login-route:${urlRoutes.login.en}`,
        loadComponent: () => import('../pages/login/login').then((m) => m.Login),
        canActivate: [isLoggedAlreadyGuard]
    },
    {
        path: $localize`:@@register-route:${urlRoutes.register.en}`,
        loadComponent: () => import('../pages/register/register').then((m) => m.Register)
    },
    {
        path: $localize`:@@activateUser-route:${urlRoutes.activateUser.en}`,
        loadComponent: () => import('../pages/activate-user/activate-user').then((m) => m.ActivateUser)
    },

    // DASHBOARD CLIENT

    {
        path: $localize`:@@dc-home-route:${urlRoutes.clientDashboard.en}`,
        loadComponent: () => import('../components/dashboard-client/dashboard-client').then((m) => m.DashboardClient), // Change this component for aside menu
        // If canActivateChild is used instead, each children object must declare a "data" property.
        canActivate: [hasRoleGuard],
        data: {
            allowedRole: UserRole.CLIENT
        },
        children: [
            {
                path: "",
                loadComponent: () => import('../pages/dashboard/client/dc-home/dc-home').then((m) => m.DcHome)
            },
            {
                path: $localize`:@@operationReceipt-route:${urlRoutes.operationReceipt.en}`,
                loadComponent: () => import('../pages/dashboard/client/operation-receipt-pdf/operation-receipt-pdf').then((m) => m.OperationReceiptPdf)
            }
        ]
    },
    
    // DASHBOARD ADMIN

    {
        path: $localize`:@@da-home-route:${urlRoutes.adminDashboard.en}`,
        loadComponent: () => import('../components/dashboard-admin/dashboard-admin').then((m) => m.DashboardAdmin), // Change this component for aside menu
        canActivate: [hasRoleGuard],
        data: {
            allowedRole: UserRole.ADMIN
        },
        children: [
            {
                path: "",
                loadComponent: () => import('../pages/dashboard/admin/da-home/da-home').then((m) => m.DaHome),
            }
        ]
    },
];
