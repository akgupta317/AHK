import { Component, OnInit } from '@angular/core';
import { element } from 'protractor';

@Component({
  selector: 'app-blogs',
  templateUrl: './blogs.component.html',
  styleUrls: ['./blogs.component.scss']
})
export class BlogsComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  ToggleRead(elementID:string){
    let more = <HTMLSpanElement>document.getElementById('more'+elementID);
    let btnRead = <HTMLButtonElement>document.getElementById('btnRead'+elementID);

    if(more.style.display == "none"){
      more.style.display="block";
      btnRead.innerText = "less..."
    }else{
      more.style.display="none";
      btnRead.innerText = "more..."
    }
  }

}
