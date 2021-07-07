import {Component, Input} from '@angular/core';
import { ChatComponent } from '../chat/chat.component';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap'
import { VideoComponent } from '../video/video.component';
import { Router } from '@angular/router';
import { BookMeetingComponent } from '../book-meeting/book-meeting.component';


@Component({
  selector: 'app-item-card',
  templateUrl: './item-card.component.html',
  styleUrls: ['./card.component.scss'],
})
export class ItemCardComponent {
  @Input() card:any;
  constructor(public dialog: NgbModal,private router: Router){

  }

  OpenchatPopup(){
      this.dialog.open(ChatComponent,{size:'md',backdrop:'static'});
  } 
  
  OpenVideoPopup(){
    this.dialog.open(VideoComponent,{size:'xl',windowClass: 'modal-video-xl'});
} 

BookMeetingWithStore(storeid){
  const modalRef= this.dialog.open(BookMeetingComponent,{size:'md',backdrop:'static'});
  modalRef.componentInstance.model.storeId = storeid;
}

}