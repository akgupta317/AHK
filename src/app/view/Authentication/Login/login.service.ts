
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { BehaviorSubject, Observable } from "rxjs";
import { filter, map } from "rxjs/operators";

@Injectable()

export class LoginService {

    constructor(private http: HttpClient) {
        
    }

    LoginUser(username:string, password:string):Observable<any> {
        let LoginUser="http://localhost:50001/Logins/UserLogin";
        let UserLoginModel={
            "username":username,
            "password":password
        };
        return this.http.post(LoginUser,UserLoginModel);
    }

    

}
