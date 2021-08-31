import {Component, Input} from '@angular/core';
import { MessageService } from 'src/app/shared/services/message.service';
import { CardManagerFilterPipe } from '../card-manager/card-manager-filter.pipe';
import { FilterService } from './filter.service';

@Component({
  selector: 'app-card-filter',
  templateUrl: './filter.component.html',
})
export class FilterComponent {
  @Input() card:any;
  model: any = {}
  categories:any;
  selectedCategory:Array<object>=[];

  constructor(private _cardManagerFilterPipe:CardManagerFilterPipe,private _filterService:FilterService,private _messageService:MessageService){
    this.GetCategories();
  }
  filterData(){
    this._cardManagerFilterPipe.onFirstComponentButtonClick(this.model["storeName"]);
  }

  GetCategories(){
    this._filterService.GetAllCategories().subscribe(res=>{
      this.categories=res;
    })
  }

  onCategoryChanges(event){
    if(event.target.checked){
      this.selectedCategory.push(event.target.value);
    }else{
      this.selectedCategory.forEach((value,index)=>{
        if(value==event.target.value) this.selectedCategory.splice(index,1);
       }); 
    }
    if(this.selectedCategory.length>0){
      this._filterService.GetItemByCategory(this.selectedCategory.join()).subscribe(res=>{
        let message={
          "sender":"filter-component",
          "receiver":"item-home-compoent",
          "data":res
        }
        this._messageService.sendMessage(message);
      })  
    }else{
      let message={
        "sender":"filter-component",
        "receiver":"item-home-compoent",
        "data":"-1"
      }
      this._messageService.sendMessage(message);
    }
 
  }
}