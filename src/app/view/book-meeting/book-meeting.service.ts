
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";


@Injectable()

export class BookMeetingService {

    constructor(private http: HttpClient) {
        
    }
  

    SetAppointment(body:any):Observable<any> {
      
        let LoginUser="http://localhost:50001/Appointments/PostAppointments";
        
        return this.http.post(LoginUser,body);
    }

    

}
