import { Component, NgZone, OnInit } from '@angular/core';
import { ViewChild,ElementRef } from '@angular/core'
import {Router} from "@angular/router"
import { constrainPoint } from '@fullcalendar/angular';
import { CookieService } from 'ngx-cookie-service';
import { HeaderService } from '../../header/header.service';
import { LoginService } from './login.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ["./login.component.scss"],
})
export class LoginComponent implements OnInit {

  @ViewChild('loginRef', {static: true }) loginElement: ElementRef;
  model: any = {}
  auth2: any;




  constructor(private router: Router,private _loginService:LoginService, private _cookieService:CookieService,
    private zone: NgZone,private _headerService:HeaderService) { }

  ngOnInit() {
    if(this._cookieService.check("Token")){
      this.router.navigate(['/default']);
    };
    this.googleInitialize();
  }


  login() {

    this._loginService.LoginUser(this.model["usernumber"],this.model["password"]).subscribe(res=>{
      if(res){
        this.model={};
        localStorage.setItem('Context', JSON.stringify(res));
         if(res["usertype"]==1){
          this.router.navigate(['/merchantView']);
          this._headerService.onLoginComplete(res);
        }else{
          this.router.navigate(['/default']);
          this._headerService.onLoginComplete(res);
        }
      }else{
       window.alert("Incorrect Password!!");
      }
    });
  }

  googleInitialize() {
    window['googleSDKLoaded'] = () => {
      window['gapi'].load('auth2', () =>{
        this.auth2 = window['gapi'].auth2.init({
          client_id: '58114179011-49ccglt8473efsh169fjk00bdk34ptcj.apps.googleusercontent.com',
          cookie_policy: 'single_host_origin',
          scope: 'profile email'
        });
        this.prepareLogin();
      });
    }
    (function(d, s, id){
        var js, fjs = d.getElementsByTagName(s)[0];
        if (d.getElementById(id)) {return;}
        js = d.createElement(s); js.id = id;
        js.src = "https://apis.google.com/js/platform.js?onload=googleSDKLoaded";
        fjs.parentNode.insertBefore(js, fjs);
      }(document, 'script', 'google-jssdk'));
    }

    prepareLogin() {
        this.auth2.attachClickHandler(this.loginElement.nativeElement, {},
          (googleUser) => {
            let profile = googleUser.getBasicProfile();
            //console.log('Token || ' + googleUser.getAuthResponse().id_token);
            //console.log('Image URL: ' + profile.getImageUrl());
            //console.log('Email: ' + profile.getEmail());
            this.zone.run(()=>this.router.navigate(['/home']));
          }, (error) => {
            alert(JSON.stringify(error, undefined, 2));
          });
          

      }
}