import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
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

  constructor(private _StoreService:StoreService,private socketService:SocketioService,
    private router: Router) { 

  }

  ngOnInit() {
    this.gotoHome();
    this._StoreService.GetStoreData().subscribe(res=>{
      this.cards=res;
    });
    if (this._StoreService.subsVar==undefined) {    
      this._StoreService.subsVar = this._StoreService.    
      invokeFirstComponentFunction.subscribe((name:string) => {    
        this.GetSearchedStoreData(name);    
      });    
    } 
  }

  ngAfterViewInit(){
    //console.log('after initialization');
    var context=localStorage.getItem('Context');
    //console.log('socketservice login called.');
    this.socketService.login(context);  
    this.UpdateStoreList();  
  }

  UpdateStoreList(){
    this.socketService.GetLiveStores().subscribe((stores:any) =>{
        let connectionList=[];
        stores.forEach(element => {
          var store=JSON.parse(element["Context"])
          if(connectionList.filter(x=>x["storeUsername"]==store["username"]).length<=0){
            connectionList.push({"storeUsername":store["username"],"storePeerId":element["PeerId"]});
          }
        });
        
        if(this.cards){
          this.cards.forEach(store => {
            connectionList.forEach(storePeer => {
             if(store["storeusername"]==storePeer["storeUsername"]){
              store["PeerId"]=storePeer["storePeerId"];
             }
           });
          });
        }
        // (<HTMLDivElement>document.getElementById('loggedInUsers')).innerHTML='';
        // store.forEach((user:any) => {
        //   (<HTMLDivElement>document.getElementById('loggedInUsers')).innerHTML += user + '<br>'
        // });
    })
  }

  GetSearchedStoreData(keywords:string){
    this._StoreService.GetSearchedStoreData(keywords).subscribe(respose=>{
      this.cards=respose;
    })
  }

  gotoHome(){
    if(localStorage["Context"]!=undefined && JSON.parse(localStorage["Context"])["usertype"]==1){
      this.router.navigate(["/merchantView"]);
    }else{
      this.router.navigate(["/home"]);
    };
  }
  
}