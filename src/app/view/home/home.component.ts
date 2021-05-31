import { Component, OnInit } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { StoreService } from './home.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  cards: any[];

  constructor(private _StoreService:StoreService) { 

  }

  ngOnInit() {
    this._StoreService.GetStoreData().subscribe(res=>{
      this.cards=res;
    }) 
  }

  
}