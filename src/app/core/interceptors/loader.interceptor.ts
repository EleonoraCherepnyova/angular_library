import { inject, Injectable } from "@angular/core";
import { LoaderService } from "../services/loader.service";
import { HttpEvent, HttpHandler, HttpRequest } from "@angular/common/http";
import { finalize, Observable } from "rxjs";

@Injectable()
export class LoaderInterceptor {
   private loader = inject(LoaderService);

   intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
      this.loader.show();
      return next.handle(req).pipe(
         finalize(() => this.loader.hide())
      );
   }
}