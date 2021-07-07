import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MerchantComponent } from './store-view/home/merchant.component';
import { AccessDeniedComponent } from './view/Authentication/AccessDenaied/accessDenied.component';
import { LoginComponent } from './view/Authentication/Login/login.component';
import { HomeComponent } from './view/home/home.component';
import { ItemHomeComponent } from './view/item-home/home-item.component';

const routes: Routes = [
   { path: '', redirectTo: '/home', pathMatch: 'full' },
   { path: 'home', component: HomeComponent },
   { path: 'merchantView', component: MerchantComponent },
   { path: 'itemView', component: ItemHomeComponent },
   { path: 'login',  component: LoginComponent,pathMatch:'full' },
   { path: 'error',  component: AccessDeniedComponent,pathMatch:'full' },
   { path: '**', component: AccessDeniedComponent }
]

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
