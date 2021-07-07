
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { BehaviorSubject, Observable } from "rxjs";
import { filter, map } from "rxjs/operators";
import { environment } from "src/environments/environment";

@Injectable()

export class ItemService {

    constructor(private http: HttpClient) {
        
    }

    GetStoreData(StoreId:number):Observable<any> {
        let LoginUser=environment.HOST_ENDPOINT+"Item/GetItemsByStoreId?storeId="+StoreId;
        return this.http.get(LoginUser);
    }

    

}
