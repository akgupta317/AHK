import {Component, Input, OnInit} from '@angular/core';
import { inherits } from 'util';

@Component({
  selector: 'app-card-manager',
  templateUrl: './card-manager.component.html',
  styleUrls: ['./card-manager.component.scss'],
})
export class CardMaagerComponent implements OnInit{

  @Input() cardsModel:any;;


constructor() {
        // console.log(translate.data);
      }
ngOnInit() {
 
  }
}