import { HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { SessionService } from "../services/auth.service";


@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  private session = inject(SessionService);

  intercept(req: HttpRequest<any>, next: HttpHandler) {
    const token = this.session.token();

    if (!token) {
      return next.handle(req);
    }

    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });

    return next.handle(cloned);
  }
}