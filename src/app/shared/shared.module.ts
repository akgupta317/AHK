import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { HttpClientModule } from "@angular/common/http";
import { RouterModule } from "@angular/router";
import { FormBuilder } from "@angular/forms";
import { TranslatePipe } from "./pipe/translate.pipe";

@NgModule({
  imports: [
    CommonModule,
    HttpClientModule,
    RouterModule,
 
  ],
  declarations: [
    TranslatePipe,
  ],
  exports: [
    TranslatePipe
  ],
  providers: [

    FormBuilder,
  ],
})
export class SharedModule {}