import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ThemePalette } from '@angular/material/core';
import { BookMeetingService } from './book-meeting.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { UserContextService } from 'src/app/shared/services/user-context.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-book-meeting',
  templateUrl: './book-meeting.component.html'
})
export class BookMeetingComponent implements OnInit {
  

  meetingForm: FormGroup;
  model: any = {}
  constructor(private _bookMeetingService:BookMeetingService,private activeModal: NgbActiveModal,private _userContextService:UserContextService,
    private router: Router) { }

  ngOnInit() {
    if(!this._userContextService.IsUserLoggedIn()){
      this.router.navigate(['/default']);
    }
  } 

  SaveUserAppointment(){
    if(this.model["meetingDate"]!==undefined && this.model["meetingTime"]!==undefined){
      let body={
        "datetime":this.model["meetingDate"]["year"] + "-" +this.model["meetingDate"]["month"]+"-"+this.model["meetingDate"]["day"]+" "+this.model["meetingTime"],
        "storeId":this.model["storeId"]
      }
      this._bookMeetingService.SetAppointment(body).subscribe(res=>{
        if(res){
          this.activeModal.dismiss();
        }
      })
    }
   
  }

  Close(){
    this.activeModal.close();
  }
}