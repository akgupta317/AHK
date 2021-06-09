
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { BehaviorSubject, Observable } from "rxjs";
import { filter, map } from "rxjs/operators";

@Injectable()

export class ItemService {

    constructor(private http: HttpClient) {
        
    }

    GetStoreData(StoreId:number):Observable<any> {
        let LoginUser="https://www.ahkapi.somee.com/Item/GetItemsByStoreId?storeId="+StoreId;
        return this.http.get(LoginUser);
    }

    

}
