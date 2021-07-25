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
    this.cards = JSON.parse('[{"id":{"timestamp":0,"machine":0,"pid":0,"increment":0,"creationTime":"1970-01-01T00:00:00Z"},"storeid":1,"storename":"Brand-3","storetype":["coco","cofo","foco","fofo"],"location":"Mohammad Vadi","brandid":1,"brandname":"Van Huensen","geolocation":{"latitude":"77.98983,","longitude":"99.87878"},"brandlogourl":"https://brandname.com/logo.png","opens":"2021-05-25T18:30:00Z","closes":"2021-05-25T18:30:00Z","createdby":"admin@availablehaikya.in","lastcatalogrefreshdate":"2021-05-25T18:30:00Z","offers":[{"offerid":1,"offername":"Big Dhamaka Sale","offerdetails":"1 + 2 on every purchase!!","offerlogo":"https://brandname/storeid/offerid/logo.png"}],"numberofstaff":5,"storecontactname":"Sanjay Dutt","storecontactphone":"987293847","storecontactemail":"store@vanhuensen.com","storeusername":"ajaysingh","storeloginpassword":"pwd123","storesecurityquestion":"storesecurityquestion","storesecurityanswer":"storesecurityanswer","islive":false},{"id":{"timestamp":0,"machine":0,"pid":0,"increment":0,"creationTime":"1970-01-01T00:00:00Z"},"storeid":1,"storename":"Brand-2","storetype":["coco","cofo","foco","fofo"],"location":"Ravet","brandid":1,"brandname":"Van Huensen","geolocation":{"latitude":"77.98983,","longitude":"99.87878"},"brandlogourl":"https://brandname.com/logo.png","opens":"2021-05-25T18:30:00Z","closes":"2021-05-25T18:30:00Z","createdby":"admin@availablehaikya.in","lastcatalogrefreshdate":"2021-05-25T18:30:00Z","offers":[{"offerid":1,"offername":"Big Dhamaka Sale","offerdetails":"1 + 2 on every purchase!!","offerlogo":"https://brandname/storeid/offerid/logo.png"}],"numberofstaff":5,"storecontactname":"Sanjay Dutt","storecontactphone":"987293847","storecontactemail":"store@vanhuensen.com","storeusername":"storeusername","storeloginpassword":"storeloginpassword","storesecurityquestion":"storesecurityquestion","storesecurityanswer":"storesecurityanswer","islive":false},{"id":{"timestamp":0,"machine":0,"pid":0,"increment":0,"creationTime":"1970-01-01T00:00:00Z"},"storeid":1,"storename":"Brand-1","storetype":["coco","cofo","foco","fofo"],"location":"Kharadi","brandid":1,"brandname":"Van Huensen","geolocation":{"latitude":"77.98983,","longitude":"99.87878"},"brandlogourl":"https://brandname.com/logo.png","opens":"2021-05-25T18:30:00Z","closes":"2021-05-25T18:30:00Z","createdby":"admin@availablehaikya.in","lastcatalogrefreshdate":"2021-05-25T18:30:00Z","offers":[{"offerid":1,"offername":"Big Dhamaka Sale","offerdetails":"1 + 2 on every purchase!!","offerlogo":"https://brandname/storeid/offerid/logo.png"}],"numberofstaff":5,"storecontactname":"Sanjay Dutt","storecontactphone":"987293847","storecontactemail":"store@vanhuensen.com","storeusername":"8888888888","storeloginpassword":"storeloginpassword","storesecurityquestion":"storesecurityquestion","storesecurityanswer":"storesecurityanswer","islive":false},{"id":{"timestamp":0,"machine":0,"pid":0,"increment":0,"creationTime":"1970-01-01T00:00:00Z"},"storeid":1,"storename":"Brand-4","storetype":["coco","cofo","foco","fofo"],"location":"Shivajinagar","brandid":1,"brandname":"Van Huensen","geolocation":{"latitude":"77.98983,","longitude":"99.87878"},"brandlogourl":"https://brandname.com/logo.png","opens":"2021-05-25T18:30:00Z","closes":"2021-05-25T18:30:00Z","createdby":"admin@availablehaikya.in","lastcatalogrefreshdate":"2021-05-25T18:30:00Z","offers":[{"offerid":1,"offername":"Big Dhamaka Sale","offerdetails":"1 + 2 on every purchase!!","offerlogo":"https://brandname/storeid/offerid/logo.png"}],"numberofstaff":5,"storecontactname":"Sanjay Dutt","storecontactphone":"987293847","storecontactemail":"store@vanhuensen.com","storeusername":"storeusername","storeloginpassword":"storeloginpassword","storesecurityquestion":"storesecurityquestion","storesecurityanswer":"storesecurityanswer","islive":false},{"id":{"timestamp":0,"machine":0,"pid":0,"increment":0,"creationTime":"1970-01-01T00:00:00Z"},"storeid":1,"storename":"Brand-1","storetype":["coco","cofo","foco","fofo"],"location":"Viman Nagar","brandid":1,"brandname":"Van Huensen","geolocation":{"latitude":"77.98983,","longitude":"99.87878"},"brandlogourl":"https://brandname.com/logo.png","opens":"2021-05-25T18:30:00Z","closes":"2021-05-25T18:30:00Z","createdby":"admin@availablehaikya.in","lastcatalogrefreshdate":"2021-05-25T18:30:00Z","offers":[{"offerid":1,"offername":"Big Dhamaka Sale","offerdetails":"1 + 2 on every purchase!!","offerlogo":"https://brandname/storeid/offerid/logo.png"}],"numberofstaff":5,"storecontactname":"Sanjay Dutt","storecontactphone":"987293847","storecontactemail":"store@vanhuensen.com","storeusername":"storeusername","storeloginpassword":"storeloginpassword","storesecurityquestion":"storesecurityquestion","storesecurityanswer":"storesecurityanswer","islive":false},{"id":{"timestamp":0,"machine":0,"pid":0,"increment":0,"creationTime":"1970-01-01T00:00:00Z"},"storeid":1,"storename":"Brand-1","storetype":["coco","cofo","foco","fofo"],"location":"Koregaon","brandid":1,"brandname":"Van Huensen","geolocation":{"latitude":"77.98983,","longitude":"99.87878"},"brandlogourl":"https://brandname.com/logo.png","opens":"2021-05-25T18:30:00Z","closes":"2021-05-25T18:30:00Z","createdby":"admin@availablehaikya.in","lastcatalogrefreshdate":"2021-05-25T18:30:00Z","offers":[{"offerid":1,"offername":"Big Dhamaka Sale","offerdetails":"1 + 2 on every purchase!!","offerlogo":"https://brandname/storeid/offerid/logo.png"}],"numberofstaff":5,"storecontactname":"Sanjay Dutt","storecontactphone":"987293847","storecontactemail":"store@vanhuensen.com","storeusername":"storeusername","storeloginpassword":"storeloginpassword","storesecurityquestion":"storesecurityquestion","storesecurityanswer":"storesecurityanswer","islive":false},{"id":{"timestamp":0,"machine":0,"pid":0,"increment":0,"creationTime":"1970-01-01T00:00:00Z"},"storeid":1,"storename":"Brand-1","storetype":["coco","cofo","foco","fofo"],"location":"Kalyani Nagar","brandid":1,"brandname":"Van Huensen","geolocation":{"latitude":"77.98983,","longitude":"99.87878"},"brandlogourl":"https://brandname.com/logo.png","opens":"2021-05-25T18:30:00Z","closes":"2021-05-25T18:30:00Z","createdby":"admin@availablehaikya.in","lastcatalogrefreshdate":"2021-05-25T18:30:00Z","offers":[{"offerid":1,"offername":"Big Dhamaka Sale","offerdetails":"1 + 2 on every purchase!!","offerlogo":"https://brandname/storeid/offerid/logo.png"}],"numberofstaff":5,"storecontactname":"Sanjay Dutt","storecontactphone":"987293847","storecontactemail":"store@vanhuensen.com","storeusername":"storeusername","storeloginpassword":"storeloginpassword","storesecurityquestion":"storesecurityquestion","storesecurityanswer":"storesecurityanswer","islive":false},{"id":{"timestamp":0,"machine":0,"pid":0,"increment":0,"creationTime":"1970-01-01T00:00:00Z"},"storeid":1,"storename":"Brand-8","storetype":["coco","cofo","foco","fofo"],"location":"Pimpri Chinchwad","brandid":1,"brandname":"Van Huensen","geolocation":{"latitude":"77.98983,","longitude":"99.87878"},"brandlogourl":"https://brandname.com/logo.png","opens":"2021-05-25T18:30:00Z","closes":"2021-05-25T18:30:00Z","createdby":"admin@availablehaikya.in","lastcatalogrefreshdate":"2021-05-25T18:30:00Z","offers":[{"offerid":1,"offername":"Big Dhamaka Sale","offerdetails":"1 + 2 on every purchase!!","offerlogo":"https://brandname/storeid/offerid/logo.png"}],"numberofstaff":5,"storecontactname":"Suneil Shetty","storecontactphone":"987293847","storecontactemail":"store@vanhuensen.com","storeusername":"storeusername","storeloginpassword":"storeloginpassword","storesecurityquestion":"storesecurityquestion","storesecurityanswer":"storesecurityanswer","islive":false}]')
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