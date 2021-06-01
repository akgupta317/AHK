import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ItemService } from './item-home.service';

@Component({
  selector: 'app-home-item',
  templateUrl: './home-item.component.html',
})
export class ItemHomeComponent implements OnInit {
  Itemcards: any[];
  CurrentStoreId:any;
  constructor(private _itemService:ItemService,private activatedRoute: ActivatedRoute) { 
    this.CurrentStoreId=this.activatedRoute.snapshot.queryParamMap.get('id')
    
  }

  ngOnInit() {
    this._itemService.GetStoreData(this.CurrentStoreId).subscribe(res=>{
        console.log(res);
    });

    this.Itemcards=[{
      ItmeName:"Van H",
      ItmeDescription:"this store contain lot of good cloths",
      
    },
    {
      ItmeName:"Van H",
      ItmeDescription:"this store contain lot of good cloths",
    },
    {
      ItmeName:"Van H",
      ItmeDescription:"this store contain lot of good cloths",
    },
    {
      ItmeName:"Van H",
      ItmeDescription:"this store contain lot of good cloths",
    },
    {
      ItmeName:"Van H",
      ItmeDescription:"this store contain lot of good cloths",
    },
    {
      ItmeName:"Van H",
      ItmeDescription:"this store contain lot of good cloths",
    },
    {
      ItmeName:"Van H",
      ItmeDescription:"this store contain lot of good cloths",
    },
    {
      ItmeName:"Van H",
      ItmeDescription:"this store contain lot of good cloths",
    },
    {
      ItmeName:"Van H",
      ItmeDescription:"this store contain lot of good cloths",
    },
    {
      ItmeName:"Van H",
      ItmeDescription:"this store contain lot of good cloths",
    }
    ,
    {
      ItmeName:"Van H",
      ItmeDescription:"this store contain lot of good cloths",
    },
    {
      ItmeName:"Van H",
      ItmeDescription:"this store contain lot of good cloths",
    },
    {
      ItmeName:"Van H",
      ItmeDescription:"this store contain lot of good cloths",
    }];
  }


}