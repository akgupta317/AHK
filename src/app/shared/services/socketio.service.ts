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
    console.log(data);
    
    this.socket.emit('Userlogin',{"Context":data,"SocketId":this.socket});
  }

  MerchantLogin(data:any){
    console.log(data);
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
  this.socket.on('storeListChanged', (message:any) => {
      observer.next(message);
  });
});
}

  FetchStores(){
  return Observable.create((observer:any) => {
  this.socket.emit('FetchStore');
  });
}

  FetchStoresList(){
  return Observable.create((observer:any) => {
  this.socket.on('PrivatestoreListChanged', (message:any) => {
      observer.next(message);
  });
});
}
}
