import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { LoginData } from '../../contracts/forms/login-data';
import { Apiresponse } from '../../contracts/common/apiresponse';
import { AuthenticatedUser } from '../../contracts/common/authenticatedUser';
import { Observable } from 'rxjs';
import { RegisterData } from '../../contracts/forms/register-data';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  // returning vs exposing observable in angular services for login
  // https://stackoverflow.com/questions/54709109/returning-vs-exposing-observable-in-angular-services
  
  private apiendpoint = environment.apiEndPoint;
  private httpclient = inject(HttpClient);

  /**
   * Allows to login in app. Depending on user role it will redirect to an url or another.
   * @param loginForm The login form data to send (usercode + password)
   * @returns {Observable<Apiresponse<AuthenticatedUser>>} The response from API REST. It contains user data to save in session
   * storage and cookie with JWT.
   */
  public login(loginForm: LoginData): Observable<Apiresponse<AuthenticatedUser>>{
    return this.httpclient.post<Apiresponse<AuthenticatedUser>>(
      `${this.apiendpoint}/auth/login`,
      loginForm,
      { withCredentials: true } // Need this to allow Backend to create cookie with JWT
    );
  }

  /**
   * It register user for client role ONLY.
   * @param registerForm  The register form data to send for creating new client user.
   * @returns {Observable<Apiresponse<void>>} The response from API REST. It only contains if the user has been registered or not.
   */
  public register(registerForm: RegisterData): Observable<Apiresponse<void>>{
    return this.httpclient.post<Apiresponse<void>>(
      `${this.apiendpoint}/auth/register`,
      registerForm
    );
  }

  /**
   * Returns the authenticated user's data and a 401 error if credentials from Cookie with JWT are not valid.
   * @returns {Observable<Apiresponse<AuthenticatedUser>>} The authenticated user's data.
   */
  public checkCredentials(): Observable<Apiresponse<AuthenticatedUser>>{
    return this.httpclient.get<Apiresponse<AuthenticatedUser>>(`${this.apiendpoint}/auth/login`, { withCredentials: true })
  }
}
