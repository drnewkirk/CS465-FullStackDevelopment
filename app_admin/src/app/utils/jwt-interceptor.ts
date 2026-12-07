import { Injectable,Provider } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { HttpInterceptor, HTTP_INTERCEPTORS } from '@angular/common/http';
import { Observable } from 'rxjs';
import {Authentication} from '../services/authentication';

@Injectable()

export class jwtInterceptor implements HttpInterceptor{

  constructor(private authenticationService: Authentication){}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Login and registration happen before a token exists, so leave them public.
    const isAuthAPI = /\/api\/(login|register)$/.test(request.url);
    if(this.authenticationService.isLoggedIn() && !isAuthAPI) {
      let token = this.authenticationService.getToken();
// console.log(token);
      const authReq = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
      return next.handle(authReq);
    }
    return next.handle(request);
  }

}

export const authInterceptProvider: Provider =
  { provide: HTTP_INTERCEPTORS,
    useClass: jwtInterceptor, multi: true };
