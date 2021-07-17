
import { Component, OnInit, VERSION } from "@angular/core";
import { Router } from "@angular/router";
import {MatDialog} from '@angular/material/dialog';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap'
import { ThemeService } from "src/app/shared/services/theme.service";
import { TranslateService } from "src/app/shared/services/translate.service";
import { ChatComponent } from "../chat/chat.component";
import { ProfileComponent } from "../Authentication/Profile/profile.component";
import { CookieService } from "ngx-cookie-service";
import { StoreService } from "../home/home.service";
declare var $: any;

@Component({
  selector: "app-header",
  templateUrl: "./header.component.html",
  styleUrls: ["./header.component.scss"],
})
export class HeaderComponent implements OnInit {
  angularVersion = VERSION;
  isLoginButtonVisible:boolean;
  isHomeVisible:boolean;
  searchedText:any;
  model: any = {}



  constructor(
    // public authService: AuthService,
    private router: Router,
    public translate: TranslateService,
    private themeService: ThemeService,
    private dialog: NgbModal,
    private _cookieService:CookieService,
    private _storeService:StoreService
  ) {
    this.isHomeVisible=true;
    // console.log(translate.data);
  }

  ngOnInit() {
    this.isLoginButtonVisible=this._cookieService.check("Token");
  }
  logout() {
    // this.authService.logout();
    this.router.navigate(["/"]);
  }

  setLang(lang: string) {
    // console.log("Language", lang);
    this.translate.use(lang).then(() => {});
  }

  updateTheme(theme: string) {
    this.themeService.updateThemeUrl(theme);
  }

  OpenProfile(){
   this.dialog.open(ProfileComponent);

  }

  NevigateToLogin(){
    this.router.navigate(["/login"]);
  }

  GetSearchResult(){
    let keyword=this.model["searchedText"];
    this._storeService.onFirstComponentButtonClick(keyword);
  }
}
