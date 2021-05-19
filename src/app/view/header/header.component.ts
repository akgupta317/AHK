
import { Component, OnInit, VERSION } from "@angular/core";
import { Router } from "@angular/router";
import {MatDialog} from '@angular/material/dialog';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap'
import { ThemeService } from "src/app/shared/services/theme.service";
import { TranslateService } from "src/app/shared/services/translate.service";
import { ChatComponent } from "../chat/chat.component";
import { ProfileComponent } from "../Authentication/Profile/profile.component";
declare var $: any;

@Component({
  selector: "app-header",
  templateUrl: "./header.component.html",
  styleUrls: ["./header.component.scss"],
})
export class HeaderComponent implements OnInit {
  angularVersion = VERSION;



  constructor(
    // public authService: AuthService,
    private router: Router,
    public translate: TranslateService,
    private themeService: ThemeService,
    private dialog: NgbModal
  ) {
    // console.log(translate.data);
  }

  ngOnInit() {}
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
   this.dialog.open(ProfileComponent,{size:'lg',windowClass: 'modal-xl'});

  }
}
