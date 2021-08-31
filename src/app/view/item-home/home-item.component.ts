import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { MessageService } from 'src/app/shared/services/message.service';
import { ItemService } from './item-home.service';
import Peer from "peerjs"
import { SocketioService } from 'src/app/shared/services/socketio.service';

@Component({
  selector: 'app-home-item',
  templateUrl: './home-item.component.html',
  styleUrls: ['./home-item.component.scss']
})
export class ItemHomeComponent implements OnInit {
  Itemcards: any[];
  CurrentStoreId: any;
  subscription: Subscription;
  peer: Peer;
  constructor(private _itemService: ItemService, private activatedRoute: ActivatedRoute, private messageService: MessageService,private socketService:SocketioService) {
    this.CurrentStoreId = this.activatedRoute.snapshot.queryParamMap.get('id');
    this.subscription = this.messageService.getMessage().subscribe(message => {
      if (message["sender"] == "filter-component" && message["receiver"] == "item-home-compoent") {
        if (message["data"] != "-1") {
          this.Itemcards = message["data"];
        } else {
          this.GetAllIteams();
        }

      }
    });
  }

  ngOnInit() {
    this.GetAllIteams();
  }
  ngAfterViewInit(){
    this.UpdateItemsOfStoreList();

    let option:Peer.PeerJSOption={config: {'iceServers': [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' },
      { urls: 'stun:stun3.l.google.com:19302' },
      { urls: 'stun:stun4.l.google.com:19302' }
    ]
  }}
    this.peer = new Peer(option);
    
    let context = JSON.parse(localStorage.getItem('Context'));

    setTimeout(() => {
      if (context) {
        context["peerid"] = this.peer.id;
        this.socketService.login(JSON.stringify(context));
      }
    }, 3000);  
  }


  UpdateItemsOfStoreList() {
    this.socketService.GetLiveStores().subscribe((stores:any) =>{
        let connectionList=[];
        stores.forEach(element => {
          var store=JSON.parse(element["Context"])
          if(connectionList.filter(x=>x["storeUsername"]==store["username"]).length<=0){
            connectionList.push({"storeUsername":store["username"],"storePeerId":element["PeerId"]});
          }
        });
        
        if(this.Itemcards){
          this.Itemcards.forEach(store => {
            connectionList.forEach(storePeer => {
             if(store["storeName"]==storePeer["storeUsername"]){
              store["PeerId"]=storePeer["storePeerId"];
             }
           });
          });
        }
    })
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
  GetAllIteams() {
    this._itemService.GetStoreData(this.CurrentStoreId).subscribe(res => {
      this.Itemcards = res;
    });
  }




}