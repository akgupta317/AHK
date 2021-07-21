import { Component, OnInit } from '@angular/core';
import { ViewChild,ElementRef } from '@angular/core'
import {Router} from "@angular/router"

@Component({
  selector: 'app-user-profile',
  templateUrl: './profile.component.html',

})
export class ProfileComponent implements OnInit {

    ngOnInit() {
       
    }
    logout(){
      window.alert("out");
    }
    
}
