import { Component, effect, inject } from '@angular/core';
import { AuthFacade } from '../../services/auth.facade';
import { LoginRequest } from '../../../../core/models/auth.interface';
import { AuthApi } from '../../services/auth.api';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login-page',
  standalone: true,
  templateUrl: './login-page.component.html',
  providers: [AuthFacade, AuthApi]
})
export class LoginPageComponent {
  constructor() {
    effect(() => {
      if (this.facade.isAuthenticated()) {
        this.router.navigate(['/']);
      }
    });
  }

  private router = inject(Router);
  private facade = inject(AuthFacade);

  loading = this.facade.loading;
  error = this.facade.error;


  login() {
    const credentials: LoginRequest = {
      email: 'email1@mail.ru',
      password: '1234'
    };

    this.facade.login(credentials);
  }

  logout() {
    this.facade.logout();
  }
}

