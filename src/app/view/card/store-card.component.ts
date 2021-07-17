import {Component, Input} from '@angular/core';
import { ChatComponent } from '../chat/chat.component';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap'
import { VideoComponent } from '../video/video.component';
import { Router } from '@angular/router';
import { BookMeetingComponent } from '../book-meeting/book-meeting.component';
import { ViewEncapsulation } from '@angular/core';


@Component({
  selector: 'app-card',
  templateUrl: './store-card.component.html',
  styleUrls: ['./card.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class CardComponent {
  @Input() card:any;
  constructor(public dialog: NgbModal,private router: Router){

  }

  OpenchatPopup() {
    const modalRef = this.dialog.open(ChatComponent, { size: 'md', backdrop: 'static' });
    (<ChatComponent>modalRef.componentInstance).card = this.card;
  }
  
  OpenVideoPopup(store:any){
    const modalRef=  this.dialog.open(VideoComponent,{ size: 'lg',windowClass: 'modal-video-xl'});
    modalRef.componentInstance.model.store = store;
} 

BookMeetingWithStore(storeId){
  const modalRef= this.dialog.open(BookMeetingComponent,{size:'md',backdrop:'static',windowClass: 'modal-video-xl'});
  modalRef.componentInstance.model.storeId = storeId;
}

ItemView(){
this.router.navigate(['/itemView'],{ queryParams: { id: this.card["storeid"] }})

}

}