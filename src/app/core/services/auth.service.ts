import { Injectable, signal, computed } from '@angular/core';
import { User } from '../models/auth.interface';

@Injectable({ providedIn: 'root' })
export class SessionService {
  private _token = signal<string | null>(null);
  private _user = signal<User | null>(null);

  token = this._token.asReadonly();
  user = this._user.asReadonly();

  isAuthenticated = computed(() => !!this._token());

  setSession(token: string, user: User) {
    this._token.set(token);
    this._user.set(user);
    localStorage.setItem('token', token);
  }

  clear() { 
    this._token.set(null);
    this._user.set(null);
    localStorage.removeItem('token');
  }
}