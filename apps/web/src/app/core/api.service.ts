import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiMessage, ContactRequest } from '@portfolio/shared';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly baseUrl = environment.apiUrl;
  constructor(private readonly http: HttpClient) {}
  sendContact(request: ContactRequest) { return this.http.post<ApiMessage>(`${this.baseUrl}/contact`, request); }
}
