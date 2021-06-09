
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { BehaviorSubject, Observable } from "rxjs";
import { filter, map } from "rxjs/operators";

@Injectable()

export class StoreService {

    constructor(private http: HttpClient) {
        
    }
  

    GetStoreData():Observable<any> {
        let header = new HttpHeaders();
        header = header.set('Access-Control-Allow-Headers', 'Content-Type').set('Access-Control-Allow-Headers','Content-Type').set("Access-Control-Allow-Origin","*");  
        //header.set('Access-Control-Allow-Headers','Content-Type');
        //.set("Access-Control-Allow-Methods","GET, POST, OPTIONS").set("Access-Control-Allow-Origin","*")
        let LoginUser="https://www.ahkapi.somee.com/Stores/GetAllStores";
        
        return this.http.get(LoginUser,{headers:header});
    }

    

}
