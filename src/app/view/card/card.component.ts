import {Component, Input} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import { ChatComponent } from '../chat/chat.component';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap'
import { VideoComponent } from '../video/video.component';


@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss'],
})
export class CardComponent {
  @Input() card:any;
  constructor(public dialog: NgbModal){

  }

  OpenchatPopup(){
      this.dialog.open(ChatComponent,{size:'md',backdrop:'static'});
  } 
  
  OpenVideoPopup(){
    this.dialog.open(VideoComponent,{size:'md',backdrop:'static'});
} 

}