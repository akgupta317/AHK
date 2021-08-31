import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Router } from "@angular/router";
import { BehaviorSubject, Observable } from "rxjs";
import { filter, map } from "rxjs/operators";
import { environment } from "src/environments/environment";

@Injectable()
export class SchedulerService {
    
    constructor(private http: HttpClient) {
        
    }

    GetMeetingsForStore():Observable<any> {
        let LoginUser=environment.HOST_ENDPOINT+"Appointments/GetAppointmentsByLoginID";
        return this.http.get(LoginUser);
    }

}