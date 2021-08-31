import {Component, Input, OnInit} from '@angular/core';
import { ChatComponent } from '../chat/chat.component';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap'
import { VideoComponent } from '../video/video.component';
import { Router } from '@angular/router';
import { BookMeetingComponent } from '../book-meeting/book-meeting.component';
import Peer from 'peerjs';




@Component({
  selector: 'app-item-card',
  templateUrl: './item-card.component.html',
  styleUrls: ['./card.component.scss'],
})
export class ItemCardComponent implements OnInit {
  @Input() card:any;
  @Input() peer: Peer;
  images: string[] = [
    "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=358&q=80",
    "https://images.unsplash.com/photo-1592789705501-f9ae4278a9c9?ixid=MnwxMjA3fDB8MHxzZWFyY2h8NHx8cGlsbG93fGVufDB8fDB8fA%3D%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    "https://images.unsplash.com/photo-1531310197839-ccf54634509e?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=401&q=80",
    "https://images.unsplash.com/photo-1622560480654-d96214fdc887?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=334&q=80",
    "https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=334&q=80",
  ];
  index: number =  Math.floor(Math.random() * 5);

  constructor(public dialog: NgbModal,private router: Router){
    

  }
  ngOnInit(){
    this.card["imageURL"]="assets/img/grursha/"+this.card["imageURL"];
  }

  OpenchatPopup(){
    const modalRef = this.dialog.open(ChatComponent, { size: 'md', backdrop: 'static' });
    (<ChatComponent>modalRef.componentInstance).card = this.card;
    (<ChatComponent>modalRef.componentInstance).peer = this.peer;
     } 
  
  OpenVideoPopup(store:any){
    const modalRef=  this.dialog.open(VideoComponent,{ size: 'lg',windowClass: 'modal-video-xl' });
    modalRef.componentInstance.model.store = store;
    (<VideoComponent>modalRef.componentInstance).peer = this.peer;
} 

BookMeetingWithStore(storeid){
  const modalRef= this.dialog.open(BookMeetingComponent,{size:'md',backdrop:'static'});
  modalRef.componentInstance.model.storeId = storeid;
}

}