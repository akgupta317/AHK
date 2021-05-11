import {Component, OnInit} from '@angular/core';
import { inherits } from 'util';

@Component({
  selector: 'app-card-manager',
  templateUrl: './card-manager.component.html',
  styleUrls: ['./card-manager.component.scss'],
})
export class CardMaagerComponent implements OnInit{

cards:any;

constructor() {
        // console.log(translate.data);
      }
ngOnInit() {
  this.cards=[{
    storeName:"Van H",
    storeDesription:"this store contain lot of good cloths",
    openAt:"11:00 AM",
    closeAt:"11:00 PM",
    isChatEnabled:true,
    isVideoEnabled:true,
    isMeetingEnabled:true,
  },
  {
    storeName:"Van H",
    storeDesription:"this store contain lot of good cloths",
    openAt:"11:00 AM",
    closeAt:"11:00 PM",
    isChatEnabled:true,
    isVideoEnabled:true,
    isMeetingEnabled:true,
  },
  {
    storeName:"Van H",
    storeDesription:"this store contain lot of good cloths",
    openAt:"11:00 AM",
    closeAt:"11:00 PM",
    isChatEnabled:true,
    isVideoEnabled:true,
    isMeetingEnabled:true,
  },
  {
    storeName:"Van H",
    storeDesription:"this store contain lot of good cloths",
    openAt:"11:00 AM",
    closeAt:"11:00 PM",
    isChatEnabled:true,
    isVideoEnabled:true,
    isMeetingEnabled:true,
  },
  {
    storeName:"Van H",
    storeDesription:"this store contain lot of good cloths",
    openAt:"11:00 AM",
    closeAt:"11:00 PM",
    isChatEnabled:true,
    isVideoEnabled:true,
    isMeetingEnabled:true,
  },
  {
    storeName:"Van H",
    storeDesription:"this store contain lot of good cloths",
    openAt:"11:00 AM",
    closeAt:"11:00 PM",
    isChatEnabled:true,
    isVideoEnabled:true,
    isMeetingEnabled:true,
  },
  {
    storeName:"Van H",
    storeDesription:"this store contain lot of good cloths",
    openAt:"11:00 AM",
    closeAt:"11:00 PM",
    isChatEnabled:true,
    isVideoEnabled:true,
    isMeetingEnabled:true,
  },
  {
    storeName:"Van H",
    storeDesription:"this store contain lot of good cloths",
    openAt:"11:00 AM",
    closeAt:"11:00 PM",
    isChatEnabled:true,
    isVideoEnabled:true,
    isMeetingEnabled:true,
  },
  {
    storeName:"Van H",
    storeDesription:"this store contain lot of good cloths",
    openAt:"11:00 AM",
    closeAt:"11:00 PM",
    isChatEnabled:true,
    isVideoEnabled:true,
    isMeetingEnabled:true,
  },
  {
    storeName:"Van H",
    storeDesription:"this store contain lot of good cloths",
    openAt:"11:00 AM",
    closeAt:"11:00 PM",
    isChatEnabled:true,
    isVideoEnabled:true,
    isMeetingEnabled:true,
  }
  ,
  {
    storeName:"Van H",
    storeDesription:"this store contain lot of good cloths",
    openAt:"11:00 AM",
    closeAt:"11:00 PM",
    isChatEnabled:true,
    isVideoEnabled:true,
    isMeetingEnabled:true,
  },
  {
    storeName:"Van H",
    storeDesription:"this store contain lot of good cloths",
    openAt:"11:00 AM",
    closeAt:"11:00 PM",
    isChatEnabled:true,
    isVideoEnabled:true,
    isMeetingEnabled:true,
  },
  {
    storeName:"Van H",
    storeDesription:"this store contain lot of good cloths",
    openAt:"11:00 AM",
    closeAt:"11:00 PM",
    isChatEnabled:true,
    isVideoEnabled:true,
    isMeetingEnabled:true,
  }];
}

}