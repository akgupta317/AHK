import {Component, Input} from '@angular/core';
import { CardManagerFilterPipe } from '../card-manager/card-manager-filter.pipe';

@Component({
  selector: 'app-card-filter',
  templateUrl: './filter.component.html',
})
export class FilterComponent {
  @Input() card:any;
  model: any = {}

  constructor(private _cardManagerFilterPipe:CardManagerFilterPipe){
    
  }
  filterData(){
    this._cardManagerFilterPipe.onFirstComponentButtonClick(this.model["storeName"]);
  }

}