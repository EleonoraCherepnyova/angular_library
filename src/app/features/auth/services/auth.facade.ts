import { inject, Injectable, signal } from "@angular/core";
import { AuthApi } from "./auth.api";
import { SessionService } from "../../../core/services/auth.service";
import { LoginRequest } from "../../../core/models/auth.interface";

@Injectable()
export class AuthFacade {
  private api = inject(AuthApi);
  private session = inject(SessionService);
  readonly isAuthenticated = this.session.isAuthenticated;

  loading = signal(false);
  error = signal<string | null>(null);

  login(dto: LoginRequest) {
    this.loading.set(true);
    this.error.set(null);

    this.api.login(dto).subscribe({
      next: (res) => {
        this.session.setSession(res.accessToken, res.user);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Login failed');
        this.loading.set(false);
      }
    });
  }

  logout() {
    this.session.clear();
  }
}