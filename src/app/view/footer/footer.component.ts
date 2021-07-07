
import { Component, OnInit, VERSION } from "@angular/core";
import { Router } from "@angular/router";
import { ThemeService } from "src/app/shared/services/theme.service";
import { TranslateService } from "src/app/shared/services/translate.service";


@Component({
  selector: "app-footer",
  templateUrl: "./footer.component.html",
  styleUrls: ["./footer.component.scss"],
})
export class FooterComponent implements OnInit {




  constructor(
    private router: Router,
    public translate: TranslateService,
    private themeService: ThemeService
  ) {
    
  }

  ngOnInit() {}

}
