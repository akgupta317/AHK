import {Component, Input, OnInit} from '@angular/core';
import { inherits } from 'util';
import { CardManagerFilterPipe } from './card-manager-filter.pipe';

@Component({
  selector: 'app-card-manager',
  templateUrl: './card-manager.component.html',
  styleUrls: ['./card-manager.component.scss'],
})
export class CardMaagerComponent implements OnInit{

  @Input() cardsModel:any;
  @Input() peer;
  searchedText:any;

constructor(private _cardManagerFilterPipe:CardManagerFilterPipe) {
        // console.log(translate.data);
      }
  ngOnInit() {
    if (this._cardManagerFilterPipe.subsVar==undefined) {    
      this._cardManagerFilterPipe.subsVar = this._cardManagerFilterPipe.    
      invokeFirstComponentFunction.subscribe((name:string) => {    
        this.searchedText=name;
      });    
    } 
  }
}