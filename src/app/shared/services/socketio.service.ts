import { Injectable } from '@angular/core';
import {io} from 'socket.io-client'
import {environment} from 'src/environments/environment'
import {Observable} from 'rxjs'

@Injectable({
  providedIn: 'root'
})
export class SocketioService {

  socket:any ;

  constructor() {
    this.socket = io(environment.SOCKET_ENDPOINT) ;
   }



  login(data:string){
    // console.log(data);
    this.socket.emit('Userlogin',{"Context":data});
  }

  MerchantLogin(data:any){
    // console.log(data);
    this.socket.emit('Storelogin',data);
  }

  GetLiveUsers(){
    return Observable.create((observer:any) => {
    this.socket.on('userListChanged', (message:any) => {
        observer.next(message);
    });
  });
 }

 GetLiveStores(){
  return Observable.create((observer:any) => {
    // console.log('storeListChanged In service');
    this.socket.on('storeListChanged', (message:any) => {
    //console.log('storeListChanged below data received');
    //console.log(message);
      observer.next(message);
  });
});
}
}
