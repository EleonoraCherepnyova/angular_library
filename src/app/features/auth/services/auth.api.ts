import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LoginRequest, LoginResponse } from '../../../core/models/auth.interface';
import { environment } from '../../../environments/environment';

@Injectable()
export class AuthApi {
  private http = inject(HttpClient);

  login(credentials: LoginRequest) {
    return this.http.post<LoginResponse>(environment.apiUrl + environment.authEndPoint, credentials);
  }
}