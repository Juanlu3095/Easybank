import { UserRole } from "./userRole";

/**
 * User interface generated when login is successful. Allows to get data faster and it can
 * tell apart client from admin role.
 */
export interface AuthenticatedUser{
    name: string;
    surname: string;
    email: string;
    phone: string;
    role: UserRole;
    isAccountLocked: boolean;
    isEnabled: boolean;
}