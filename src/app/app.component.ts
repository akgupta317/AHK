import { Component, OnDestroy, OnInit } from '@angular/core';
import { MediaObserver,MediaChange } from '@angular/flex-layout';
import { Subscription } from 'rxjs';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit,OnDestroy {
  title = 'AHK';
  mediaSub:Subscription;

  constructor(public mediaObserver:MediaObserver){

  }
  ngOnDestroy(){
    this.mediaSub.unsubscribe();
  }

  ngOnInit(){
    this.mediaSub=this.mediaObserver.asObservable().subscribe( (result:MediaChange[]) =>{
        result.forEach(element => {
          // console.log(element.mqAlias)
         });
        ;
      }
    )  
  }
}
