import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-merchant-sub-header',
  templateUrl: './store-sub-header.component.html',
  styleUrls:['./store-sub-header.component.scss'],
})
export class MerchantSubHeaderComponent implements OnInit {

  @Input() recLiveUserCount:number;
  constructor() { }

  ngOnInit() {
    
  }


}