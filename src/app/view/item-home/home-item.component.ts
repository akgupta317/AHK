import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home-item',
  templateUrl: './home-item.component.html',
})
export class ItemHomeComponent implements OnInit {
  Itemcards: any[];

  constructor() { }

  ngOnInit() {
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