
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { BehaviorSubject, Observable } from "rxjs";
import { filter, map } from "rxjs/operators";
import { environment } from "src/environments/environment";

@Injectable()

export class FilterService {

    constructor(private http: HttpClient) {
        
    }

    GetItemByCategory(categories):Observable<any> {
        let LoginUser=environment.HOST_ENDPOINT+"Item/GetItemsByCategories?categories="+categories;
        return this.http.get(LoginUser);
    }
    GetAllCategories():Observable<any> {
        let LoginUser=environment.HOST_ENDPOINT+"Category/GetCategories";
        return this.http.get(LoginUser);
    }

    

}
