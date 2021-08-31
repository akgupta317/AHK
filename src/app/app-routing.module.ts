import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutUsComponent } from './about-us/about-us.component';
import { BlogsComponent } from './blogs/blogs.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { OurExperienceComponent } from './our-experience/our-experience.component';
import { MerchantComponent } from './store-view/home/merchant.component';
import { AccessDeniedComponent } from './view/Authentication/AccessDenaied/accessDenied.component';
import { LoginComponent } from './view/Authentication/Login/login.component';
import { HomeComponent } from './view/home/home.component';
import { ItemHomeComponent } from './view/item-home/home-item.component';

const routes: Routes = [
   { path: '', redirectTo: '/itemView?id=2', pathMatch: 'full' },
   { path: 'home', component: HomeComponent },
   { path: 'ourexperience', component: OurExperienceComponent },
   { path: 'blogs', component: BlogsComponent },
   { path: 'contactus', component: ContactUsComponent },
   { path: 'merchantView', component: MerchantComponent },
   { path: 'itemView', component: ItemHomeComponent },
   { path: 'login',  component: LoginComponent,pathMatch:'full' },
   { path: 'error',  component: AccessDeniedComponent,pathMatch:'full' },
   { path: 'default',  redirectTo: '/itemView?id=2',pathMatch:'full' },
   { path: '**', component: AccessDeniedComponent }
]

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
