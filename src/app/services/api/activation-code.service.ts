import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ActivationCodeService {
  private httpclient = inject(HttpClient);
  private apiendpoint = environment.apiEndPoint

  public activateUser(code: string){
    return this.httpclient.post(`${this.apiendpoint}/activate/${code}`, null)
  }
}
