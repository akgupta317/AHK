import {EventEmitter, Pipe, PipeTransform}  from '@angular/core';
import { Subscription } from 'rxjs';

@Pipe({
    name:'CardManagerFilter'
})

export class CardManagerFilterPipe implements PipeTransform{
    transform(cards:any,searchedText:string){
        if(!cards || !searchedText){
            return cards
        }

        return cards.filter(card=>card["storename"].toLowerCase().indexOf(searchedText.toLowerCase())!== -1);
    }


    invokeFirstComponentFunction = new EventEmitter();    
    subsVar: Subscription;

    onFirstComponentButtonClick(keyword:string) {    
        this.invokeFirstComponentFunction.emit(keyword);    
    } 
}