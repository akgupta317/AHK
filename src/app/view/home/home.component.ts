import { Component, OnInit } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { SocketioService } from 'src/app/shared/services/socketio.service';
import { StoreService } from './home.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  cards: any[];
  store: any[];

  constructor(private _StoreService:StoreService,private socketService:SocketioService) { 

  }

  ngOnInit() {
    this._StoreService.GetStoreData().subscribe(res=>{
      this.cards=res;
    });
    this.UpdateStoreList();
  }

  ngAfterViewInit(){
    var context=localStorage.getItem('Context');
    this.socketService.login(context);    
  }

  UpdateStoreList(){
    this.socketService.GetLiveStores().subscribe((stores:any) =>{
        console.log('component UpdatedStoreList: ');
        console.log(stores);
        let connectionList=[];
        stores.forEach(element => {
          if(connectionList.filter(x=>x["storeUsername"]==store["username"]).length<=0){
            var store=JSON.parse(JSON.stringify(element["Context"]))
            connectionList.push({"storeUsername":store["username"],"storePeerId":element["PeerId"]});
          }
        });

        this.cards.forEach(store => {
          connectionList.forEach(storePeer => {
           if(store["storeusername"]==storePeer["storeUsername"]){
            store["PeerId"]=storePeer["storePeerId"];
           }
         });
        });
        // (<HTMLDivElement>document.getElementById('loggedInUsers')).innerHTML='';
        // store.forEach((user:any) => {
        //   (<HTMLDivElement>document.getElementById('loggedInUsers')).innerHTML += user + '<br>'
        // });
    })
  }
  
}