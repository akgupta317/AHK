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
    })
    this.socketService.FetchStoresList().subscribe(res=>{
      this.store=res;
    }); 
  }

  ngAfterViewInit(){
    var context=localStorage.getItem('Context');
    this.socketService.login(context);
    this.socketService.FetchStores();
    
  }

  
}