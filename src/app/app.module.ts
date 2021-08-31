import { NgModule  } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FullCalendarModule } from '@fullcalendar/angular'; 
import dayGridPlugin from '@fullcalendar/daygrid'; 
import interactionPlugin from '@fullcalendar/interaction'; 

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SharedModule } from './shared/shared.module';
import { HeaderComponent } from './view/header/header.component';
import {MaterialModule} from './shared/material.module'; 
import { FooterComponent } from './view/footer/footer.component';
import { CardComponent } from './view/card/store-card.component';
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
import { QueriesComponent } from './store-view/query-panal/queries.component';
import { MeetingSchedulerService } from './store-view/meeting-scheduler/meeting-scheduler.service';
import { MeetingSchedulerComponent } from './store-view/meeting-scheduler/meeting-scheduler';
import { ItemHomeComponent } from './view/item-home/home-item.component';
import { LoginService } from './view/Authentication/Login/login.service';
import { CookieService } from 'ngx-cookie-service';
import { StoreService } from './view/home/home.service';
import { BookMeetingComponent } from './view/book-meeting/book-meeting.component';
import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ItemCardComponent } from './view/card/item-card.component';
import { ItemService } from './view/item-home/item-home.service';
import { BookMeetingService } from './view/book-meeting/book-meeting.service';
import { UserContextService } from './shared/services/user-context.service';
import { AccessDeniedComponent } from './view/Authentication/AccessDenaied/accessDenied.component';
import { SchedulerComponent } from './store-view/scheduler/scheduler.component';
import { CardManagerFilterPipe } from './view/card-manager/card-manager-filter.pipe';
import { OurExperienceComponent } from './our-experience/our-experience.component';
import { AboutUsComponent } from './about-us/about-us.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { HeaderService } from './view/header/header.service';
import { BlogsComponent } from './blogs/blogs.component';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './shared/services/http-interceptor.service';
import { SchedulerService } from './store-view/scheduler/scheduler.service';
import { FilterService } from './view/filter/filter.service';
import { MessageService } from './shared/services/message.service';







FullCalendarModule.registerPlugins([ 
  dayGridPlugin,
  interactionPlugin
]);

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
    MerchantSubHeaderComponent,
    QueriesComponent,
    MeetingSchedulerComponent,
    ItemHomeComponent,
    BookMeetingComponent,
    ItemCardComponent,
    AccessDeniedComponent,
    SchedulerComponent,
    CardManagerFilterPipe,
    OurExperienceComponent,
    AboutUsComponent,
    ContactUsComponent,
    BlogsComponent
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
    MatDialogModule,  
    FullCalendarModule,
    NgxMaterialTimepickerModule,
    MatDatepickerModule,
    NgbModule,
    HttpClientModule
    
  ],
  providers: [MatDialog,{provide: MAT_DIALOG_DEFAULT_OPTIONS, useValue: {hasBackdrop: false}},MeetingSchedulerService,LoginService,
    CookieService,StoreService,ItemService,BookMeetingService,UserContextService,SchedulerService, FilterService,MessageService,
    CardManagerFilterPipe,HeaderService,{
      provide: HTTP_INTERCEPTORS, 
      useClass: AuthInterceptor, 
      multi: true
    }],
  entryComponents:[ChatComponent],
  bootstrap: [AppComponent],
  exports: [],
})
export class AppModule { }
