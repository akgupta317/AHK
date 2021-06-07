
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { CookieService } from "ngx-cookie-service";
import { BehaviorSubject, Observable } from "rxjs";
import { filter, map } from "rxjs/operators";

@Injectable()

export class UserContextService {

    constructor(private http: HttpClient,private _cookieService:CookieService) {
        
    }

    IsUserLoggedIn(){
        return (this._cookieService.check("Token"))

    }
}
