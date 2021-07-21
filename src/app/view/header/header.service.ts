
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { EventEmitter, Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { Subscription } from "rxjs";
import { BehaviorSubject, Observable } from "rxjs";
import { filter, map } from "rxjs/operators";
import { environment } from "src/environments/environment";

@Injectable()

export class HeaderService {

    invokeFirstComponentFunction = new EventEmitter();    
    subsVar: Subscription;
    
    constructor(private http: HttpClient) {
        
    }
    
    onLoginComplete(context:any) {    
        this.invokeFirstComponentFunction.emit(context);    
    }  

}
