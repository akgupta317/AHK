import { Component, Input, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SchedulerComponent } from '../scheduler/scheduler.component';

@Component({
  selector: 'app-merchant-sub-header',
  templateUrl: './store-sub-header.component.html',
  styleUrls:['./store-sub-header.component.scss'],
})
export class MerchantSubHeaderComponent implements OnInit {

  @Input() recLiveUserCount:number;
  constructor(public dialog: NgbModal) { }

  ngOnInit() {
    
  }
  showMeetings(){
    const modalRef=  this.dialog.open(SchedulerComponent,{ size: 'lg',windowClass: 'modal-video-xl'});
    // modalRef.componentInstance.model.store = store;
  }

}