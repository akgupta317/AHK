import { Component, OnInit } from '@angular/core';
import { ViewChild,ElementRef } from '@angular/core'
import {Router} from "@angular/router"

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ["./login.component.scss"],
})
export class LoginComponent implements OnInit {

  @ViewChild('loginRef', {static: true }) loginElement: ElementRef;
  model: any = {}
  auth2: any;

  constructor(private router: Router) { }

  ngOnInit() {
    this.googleInitialize();
  }


  login() {
    console.log(this.model)
  }

  googleInitialize() {
    window['googleSDKLoaded'] = () => {
      window['gapi'].load('auth2', () => {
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
            console.log('Token || ' + googleUser.getAuthResponse().id_token);
            console.log('Image URL: ' + profile.getImageUrl());
            console.log('Email: ' + profile.getEmail());
            this.router.navigate(['/home'])
          }, (error) => {
            alert(JSON.stringify(error, undefined, 2));
          });
      }
}