
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { environment } from "src/environments/environment";


@Injectable()

export class BookMeetingService {

    constructor(private http: HttpClient) {
        
    }
  

    SetAppointment(body:any):Observable<any> {
      
        let LoginUser=environment.HOST_ENDPOINT+"Appointments/PostAppointments";
        
        return this.http.post(LoginUser,body);
    }

    

}
