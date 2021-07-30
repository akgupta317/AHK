import {Component, Input} from '@angular/core';
import { ChatComponent } from '../chat/chat.component';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap'
import { VideoComponent } from '../video/video.component';
import { Router } from '@angular/router';
import { BookMeetingComponent } from '../book-meeting/book-meeting.component';
import { ViewEncapsulation } from '@angular/core';
import Peer from "peerjs";

@Component({
  selector: 'app-card',
  templateUrl: './store-card.component.html',
  styleUrls: ['./card.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class CardComponent {
  @Input() card:any;
  @Input() peer: Peer;
  filledStars: number =  Math.floor(Math.random() * 5) + 1;
  unfilledStars: number = 5 - this.filledStars;
  numReviews: number = Math.floor(Math.random() * 4000) + 1000;

  constructor(public dialog: NgbModal,private router: Router){

  }

  OpenchatPopup() {
    const modalRef = this.dialog.open(ChatComponent, { size: 'md', backdrop: 'static' });
    (<ChatComponent>modalRef.componentInstance).card = this.card;
    (<ChatComponent>modalRef.componentInstance).peer = this.peer;
    console.log(this.card);
  }
  
  OpenVideoPopup(store:any){
    const modalRef=  this.dialog.open(VideoComponent,{ size: 'lg',windowClass: 'modal-video-xl' });
    modalRef.componentInstance.model.store = store;
    (<VideoComponent>modalRef.componentInstance).peer = this.peer;
} 

BookMeetingWithStore(storeId){
  const modalRef= this.dialog.open(BookMeetingComponent,{size:'md',backdrop:'static',windowClass: 'modal-video-xl'});
  modalRef.componentInstance.model.storeId = storeId;
}

ItemView(){
this.router.navigate(['/itemView'],{ queryParams: { id: this.card["storeid"] }})

}

}