import { Component, OnInit, Input, OnDestroy } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import Peer from "peerjs";

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.scss']
})
export class ChatComponent implements OnInit, OnDestroy {

  @Input() card: any;

  peer: Peer;
  myID: string;
  peerID: string = "";
  messages: any = [];
  connection: Peer.DataConnection;
  activeModal: NgbActiveModal;

  constructor(activeModal: NgbActiveModal) {
    this.activeModal = activeModal;
  }

  ngOnDestroy() {
    this.connection.close();
    localStorage.removeItem("messages");
  }

  ngOnInit(): void {
    // console.log(this.card);

    setTimeout(() => {
      console.log(this.card["PeerId"]);
      this.peerID = this.card["PeerId"];
      if (!this.peerID) {
        setTimeout(() => {
          this.peerID = this.card["PeerId"];
          this.connect();
        }, 2000);
      } else {
        this.connect();
      }
    }, 2000);

    this.peer = new Peer();

    this.peer.on("open", (id: string) => {
      this.myID = id;
    });

    // Don't think this event ever takes place since the user is 
    //    always the one to initiate the connection
    this.peer.on("connection", (conn: Peer.DataConnection) => {

      if (localStorage.getItem("messages") != null) {
        console.log("bruh")
        this.messages = JSON.parse(localStorage.getItem("messages"));
      }

      if (conn.peer === this.connection.peer) {

        console.log("Already connected to user");

      } else {

        this.peerID = conn.peer;
        this.connection = conn;
        console.log("Connection received");
        this.ready();

      }

    });
  }

  ready() {

    this.connection.on("data", (data: string) => {
      console.log("Received: ", data);
      this.addMessage(data, false)
    });

    this.connection.on("close", () => {
      console.log("Connection closed");
      this.messages = [];
    });

  }

  connect() {

    console.log("Connecting to", this.peerID);

    if (this.connection !== undefined && this.connection.peer === this.peerID) {
      console.log("Already connected to user");
    } else {
      this.connection = this.peer.connect(this.peerID);
      this.ready();
    }

  }

  sendMessage() {
    let message = (<HTMLInputElement>document.getElementById("message-input")).value;
    this.connection.send(message);
    this.addMessage(message, true);
    (<HTMLInputElement>document.getElementById("message-input")).value="";
  }

  closeConnection() {
    this.connection.close();
    this.activeModal.close();
  }

  addMessage(message: string, sent: boolean) {
    this.messages.push({
      text: message,
      sent: sent
    });
    localStorage.setItem("messages", JSON.stringify(this.messages));
  }

}
