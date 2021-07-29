import { stringify } from '@angular/compiler/src/util';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import Peer from "peerjs"

@Component({
  selector: 'app-home-merchant',
  templateUrl: './merchant.component.html',
  styleUrls: ['./merchant.component.scss'],
})
export class MerchantComponent implements OnInit {

  liveUserCount: number = 0;
  peer: Peer = null;
  myID: string;
  otherID: string = "";
  messages: any = {}
  connections: any = [];
  unread: number;
  unreadChats: any = [];
  peerIDs: string[] = [];
  doReconnect: boolean = false;
  users: any;
  usernames: any = {};

  constructor(private router: Router) {
    this.unread = 0;
  }

  ngOnInit() {
    this.gotoHome();
    if (localStorage.getItem("peerIDs") != null) {
      this.peerIDs = JSON.parse(localStorage.getItem("peerIDs"));
      this.doReconnect = true;
    }
  }

  reconnect() {
    this.messages = JSON.parse(localStorage.getItem("messages")) || {};
    for (let i = 0; i < this.peerIDs.length; i++) {
      let conn = this.peer.connect(this.peerIDs[i]);
      this.connections.push(conn);
      this.ready(conn);
    }
  }

  readChat(peerID) {
    if (this.unreadChats.includes(peerID)) {
      // (<HTMLDivElement>document.getElementById(peerID.slice(0, 6))).style.backgroundColor="rgba(0,0,0,.03)";
      (<HTMLImageElement>document.getElementById(peerID.slice(1, 6))).style.display = "none";
      this.unread -= 1;
      this.unreadChats.splice(this.unreadChats.indexOf(peerID), 1);
    }
  }

  unreadChat(peerID) {
    this.unreadChats.push(peerID);
    // (<HTMLDivElement>document.getElementById(peerID.slice(0, 6))).style.backgroundColor = "#aabbcc";
    (<HTMLImageElement>document.getElementById(peerID.slice(1, 6))).style.display = "inline";
    this.unread += 1;
  }

  setUsers(users) {
    this.users = users.map(obj => JSON.parse(obj["Context"]));
    for (let i = 0; i < this.users.length; i++) {
      this.usernames[this.users[i]["peerid"]] = this.users[i].username;
    }
    console.log(this.usernames);
  }

  setPeerId(peer) {

    this.peer = peer;
    this.myID = peer.id;

    if (this.doReconnect) {
      this.reconnect();
    }

    this.peer.on("connection", (conn: Peer.DataConnection) => {

      // Check if peer attribute of connection is present in the array of connections
      // https://stackoverflow.com/questions/8217419/how-to-determine-if-javascript-array-contains-an-object-with-an-attribute-that-e/8217584#8217584

      if (this.connections.some((c:Peer.DataConnection) => c.peer === conn.peer)) {
        console.log("Already connected to user");
      } else {
        this.connections.push(conn);
        this.peerIDs.push(conn.peer);
        localStorage.setItem("peerIDs", JSON.stringify(this.peerIDs));
        console.log("Connection received");
        this.ready(conn);
      }
    });
  }

  /*createArray() {
    let keys = Object.keys(this.connections);
    for (let i = 0; i < keys.length; i++) {
      this.connectionsArray.push(this.connections[keys[i]]);
    }
  }*/

  ready(conn) {

    conn.on("data", (data: string) => {
      this.addMessage(conn.peer, data, false);
      this.unreadChat(conn.peer);
    });

    conn.on("close", () => {
      let index = this.connections.findIndex((c:Peer.DataConnection) => c.peer === conn.peer);
      this.connections.splice(index, 1);
      this.peerIDs.splice(index, 1);
      delete this.usernames[conn.peer];
      localStorage.setItem("peerIDs", JSON.stringify(this.peerIDs));
      delete this.messages[conn.peer];
      localStorage.setItem("messages", JSON.stringify(this.messages));
      this.readChat(conn.peer);
    });

  }

  addMessage(peerID, data, sent) {
    if (!this.messages[peerID]) {
      this.messages[peerID] = [{
        text: data,
        sent: sent,
      }];
    } else {
      this.messages[peerID].push({
        text: data,
        sent: sent
      });
    }

    localStorage.setItem("messages", JSON.stringify(this.messages));
  }

  // Won't really allow the merchant to be able to connect with shoppers
  /*
  connect() {
    console.log("Connecting to", this.otherID);
    if (this.connections.some((c:Peer.DataConnection) => c.peer === this.otherID)) {
      console.log("Already connected to user");
    } else {
      this.connections.push(this.peer.connect(this.otherID));
      this.ready();
    }
  }*/

  sendMessage(peerID) {
    let index = this.connections.findIndex((c: Peer.DataConnection) => c.peer === peerID);
    let message = (<HTMLInputElement>document.getElementById(peerID)).value;
    this.connections[index].send(message);
    this.addMessage(peerID, message, true);
    (<HTMLInputElement>document.getElementById(peerID)).value="";
  }

  closeConnection(peerID: string) {
    let removeIndex = this.connections.findIndex((c: Peer.DataConnection) => c.peer === peerID);
    this.connections[removeIndex].close();
  }

  GetLiveUserCount(count: number) {
    this.liveUserCount = count;
  }

  OpenChat() {
    (<HTMLDivElement>document.getElementById('sidebarRight')).style.width = "35%";
    (<HTMLDivElement>document.getElementById('mainDiv')).style.marginRight = "35%";
  }

  CloseChat() {
    (<HTMLDivElement>document.getElementById('sidebarRight')).style.width = "0";
    (<HTMLDivElement>document.getElementById('mainDiv')).style.marginRight = "0";
  }

  ToggleChat(className) {
    let button: HTMLButtonElement = event.target as HTMLButtonElement;
    // let userName = button.id.replace('btn', '') + 'Chat';
    let chatDiv = (<HTMLDivElement>document.getElementById(className));
    if (button.innerText == '+') {
      button.innerText = "-";
      chatDiv.style.display = "block";
    } else {
      button.innerText = "+";
      chatDiv.style.display = "none";
    }
  }

  gotoHome(){
    if(localStorage["Context"]!=undefined && JSON.parse(localStorage["Context"])["usertype"]==1){
      this.router.navigate(["/merchantView"]);
    }else{
      this.router.navigate(["/home"]);
    };
  }
}