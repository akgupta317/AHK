import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SharedModule } from './shared/shared.module';
import { HeaderComponent } from './view/header/header.component';
import {MaterialModule} from './shared/material.module'; 
import { FooterComponent } from './view/footer/footer.component';
import { CardComponent } from './view/card/card.component';
import { CardMaagerComponent } from './view/card-manager/card-manager.component';
import { FilterComponent } from './view/filter/filter.component';
import { LoginComponent } from './view/Authentication/Login/login.component';
import { HomeComponent } from './view/home/home.component';
import { ChatComponent } from './view/chat/chat.component';
import {MatDialog, MatDialogModule, MAT_DIALOG_DEFAULT_OPTIONS} from '@angular/material/dialog';
import { VideoComponent } from './view/video/video.component';
import { ProfileComponent } from './view/Authentication/Profile/profile.component';
import { MerchantComponent } from './store-view/home/merchant.component';
import { MerchantSubHeaderComponent } from './store-view/store-view-sub-header/store-sub-header.component';




@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    CardComponent,
    CardMaagerComponent,
    FilterComponent,
    LoginComponent,
    HomeComponent,
    ChatComponent,
    VideoComponent,
    ProfileComponent,
    MerchantComponent,
    MerchantSubHeaderComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    SharedModule,
    MaterialModule,
    FlexLayoutModule,
    FormsModule,
    ReactiveFormsModule,
    MatDialogModule
  ],
  providers: [MatDialog,{provide: MAT_DIALOG_DEFAULT_OPTIONS, useValue: {hasBackdrop: false}}],
  entryComponents:[ChatComponent],
  bootstrap: [AppComponent],
  exports: [],
})
export class AppModule { }
