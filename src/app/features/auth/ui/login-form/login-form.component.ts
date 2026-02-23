import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthApi } from '../../services/auth.api';
import { AuthFacade } from '../../services/auth.facade';

@Component({
  selector: 'app-login-form',
  templateUrl: './login-form.component.html',
  styleUrls: ['./login-form.component.scss'],
  providers: [AuthApi, AuthFacade]
})
export class LoginFormComponent implements OnInit {
  private router = inject(Router);
  private facade = inject(AuthFacade);

  constructor() { }

  ngOnInit() {
  }

}
