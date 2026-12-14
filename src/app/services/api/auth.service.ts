import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { LoginData } from '../../contracts/forms/login-data';
import { Apiresponse } from '../../contracts/common/apiresponse';
import { AuthenticatedUser } from '../../contracts/common/authenticatedUser';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  
  private apiendpoint = environment.apiEndPoint;
  private httpclient = inject(HttpClient);

  public login(loginForm: LoginData){
    return this.httpclient.post<Apiresponse<AuthenticatedUser>>(
      `${this.apiendpoint}/auth/login`,
      loginForm,
      { withCredentials: true }
    );
  }
}
