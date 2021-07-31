import { Injectable } from "@angular/core";
import { HttpEvent, HttpInterceptor, HttpHandler,HttpRequest, HttpErrorResponse } from "@angular/common/http";
import { throwError, Observable, BehaviorSubject, of } from "rxjs";
import { catchError, filter, take, switchMap } from "rxjs/operators";
import { CookieService } from "ngx-cookie-service";
 
@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  private AUTH_HEADER = "Authorization";
  private token = "";

  constructor(private _cookieService:CookieService){
        
  }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
 
    if (!req.headers.has('Content-Type')) {
      req = req.clone({
        headers: req.headers.set('Content-Type', 'application/json')
      });
    }

    if(this._cookieService.check("Token")){
        this.token=this._cookieService.get("Token");
    }
    if(this.token!="" && this.token!=undefined && !req.headers.has('Authorization') && !req.headers.has('Cookie')){
        req= req.clone({
        
            headers: req.headers.set(this.AUTH_HEADER, "Bearer " + this.token)
          });
    }
   
    return next.handle(req);
  } 
}