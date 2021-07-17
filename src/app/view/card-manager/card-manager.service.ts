import { HttpClient, HttpHeaders } from "@angular/common/http";
import { EventEmitter, Injectable } from "@angular/core";
import { Subscription } from "rxjs";


@Injectable()

export class CardManagerService {


    invokeFirstComponentFunction = new EventEmitter();    
    subsVar: Subscription;
    
    constructor(private http: HttpClient) {
        
    }
    
    onFirstComponentButtonClick(keyword:string) {    
        this.invokeFirstComponentFunction.emit(keyword);    
      } 

    

}