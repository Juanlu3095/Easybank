import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ContactData } from '../../contracts/forms/contact-data';
import { Apiresponse } from '../../contracts/common/apiresponse';
import { MessageDto } from '../../contracts/dto/message/message.dto';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  private apiendpoint = environment.apiEndPoint
  private httpClient = inject(HttpClient);

  /**
   * Allows client sends message to API by HTTP request.
   * @param {ContactData} contactData The contact form data to send.
   * @returns {Observable<Apiresponse<MessageDto>>} The response from API REST.
   */
  public sendMessage(contactData: ContactData): Observable<Apiresponse<MessageDto>>{
    const headers = new HttpHeaders()
    headers.set("Access-Control-Allow-Origin", "*")
    return this.httpClient.post<Apiresponse<MessageDto>>(`${this.apiendpoint}/message`, contactData, { headers });
  }
}
