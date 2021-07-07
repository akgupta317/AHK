import { stringify } from '@angular/compiler/src/util';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home-merchant',
  templateUrl: './merchant.component.html',
  styleUrls:['./merchant.component.scss'],
})
export class MerchantComponent implements OnInit {
  liveUserCount:number=0;
  constructor() { }

  ngOnInit() {
    //merchant after login
  }

  GetLiveUserCount(count:number){
    this.liveUserCount=count;
  }

  OpenChat(){
    (<HTMLDivElement>document.getElementById('sidebarRight')).style.width="35%";
    (<HTMLDivElement>document.getElementById('mainDiv')).style.marginRight="35%";
  }

  CloseChat(){
    (<HTMLDivElement>document.getElementById('sidebarRight')).style.width="0";
    (<HTMLDivElement>document.getElementById('mainDiv')).style.marginRight="0";
  }
  
  ToggleChat(event:Event){
    let button:HTMLButtonElement = event.target as HTMLButtonElement;
    let userName = button.id.replace('btn','')+'Chat';
    let chatDiv = (<HTMLDivElement>document.getElementById(userName))
    if(button.innerText == '+'){
      button.innerText = "-";
      chatDiv.style.display="block";
    }else{
      button.innerText = "+";
      chatDiv.style.display="none";
    }
  }
}