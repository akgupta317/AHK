import { Injectable } from '@angular/core';
import {io} from 'socket.io-client'
import {environment} from 'src/environments/environment'
import {Observable} from 'rxjs'

@Injectable({
  providedIn: 'root'
})
export class SocketioService {

  socket:any ;

  constructor() { }

  setupSocketConnection(){
    this.socket = io(environment.SOCKET_ENDPOINT) ;
  }

  login(data:string){
    this.socket.emit('login',data);
  }

  GetLiveUsers(){
    return Observable.create((observer:any) => {
    this.socket.on('userListChanged', (message:any) => {
        observer.next(message);
    });
  });
 }
}
