import { CalendarOptions } from '@fullcalendar/angular';
import { Component, OnInit, AfterViewInit, Output, EventEmitter } from '@angular/core';
import Peer from 'peerjs';
import { SocketioService } from 'src/app/shared/services/socketio.service';
import { Howl } from 'howler';
import { hasUncaughtExceptionCaptureCallback } from 'process';

@Component({
  selector: 'app-meeting-scheduler',
  templateUrl: './meeting-scheduler.html'
})

export class MeetingSchedulerComponent implements OnInit, AfterViewInit {
  
  incomingCall: boolean;
  peer: Peer;
  myPeerID: string;
  model: any = {}
  call: any;
  incomingAudio: Howl;
  inCall: boolean;
  shouldFaceFront: boolean = true;
  constraints: MediaStreamConstraints = { 
    video: {
      facingMode: "user"
    }, 
    audio: true 
  };
  n = <any>navigator;
  
  @Output() liveUserCountEvent = new EventEmitter<any>();
  @Output() peerIdEmit = new EventEmitter<Peer>();
  @Output() usersEmit = new EventEmitter();
  private socketService = new SocketioService;

  ngOnInit() {
    this.n.getUserMedia = this.n.getUserMedia || this.n.webkitGetUserMedia || this.n.mozGetUserMedia;

    this.inCall = false;
    this.UpdateUserList();
    this.incomingCall = false;
    this.incomingAudio = new Howl({
      src: ["assets/audio/incoming-call.wav"],
      loop: true,
    });
  }

  calendarOptions: CalendarOptions = {
    initialView: 'dayGridMonth',
    dateClick: this.handleDateClick.bind(this), // bind is important!
    events: [
      { start: '2021-05-18 13:00', end: '2021-05-18 02:00' },
      { start: '2021-05-18 03:00', end: '2021-05-18 02:00' },

    ]
  };

  handleDateClick(arg) {
    alert('date click! ' + arg.dateStr)
  }

  ngAfterViewInit() {

    // this.peer = new Peer();  
    var option: Peer.PeerJSOption = {
      config: {
        'iceServers': [
          { urls: 'stun:stun.l.google.com:19302' },
          { urls: 'stun:stun1.l.google.com:19302' },
          { urls: 'stun:stun2.l.google.com:19302' },
          { urls: 'stun:stun3.l.google.com:19302' },
          { urls: 'stun:stun4.l.google.com:19302' }
        ]
      }
    }
    
    /*if (localStorage.getItem("peer") != null) {
      this.peer = JSON.parse(localStorage.getItem("peer"));
    } else {
      this.peer = new Peer(option);
      localStorage.setItem("peer", JSON.stringify(this.peer))
    }*/

    this.peer = new Peer(option);

    setTimeout(() => {
      this.myPeerID = this.peer.id;//taking a while to fetch from the internet
      //console.log("text " +this.myPeerID);
      this.peerIdEmit.emit(this.peer);
      var context = localStorage.getItem('Context');
      var SocketData = {
        "Context": context,
        "PeerId": this.myPeerID
      }

      this.socketService.MerchantLogin(SocketData);

    }, 3000);

    this.peer.on('call', (call: Peer.MediaConnection) => {

      if (this.inCall) {
        alert("Another call declined.")
        call.close();
      } else {
        this.incomingCall = true;
        this.incomingAudio.play()
        this.call = call;
        console.log(this.call)
        this.call.on("close", () => {
          console.log("Closed call");
          this.Hangup();
        })
      }


      /*n.getUserMedia(constraints, function (stream: any) {
        call.answer(stream);
        (<HTMLVideoElement>document.getElementById('localVideo')).srcObject = stream;
        call.on('stream', function (remoteStream: any) {
          (<HTMLVideoElement>document.getElementById('remoteVideo')).srcObject = remoteStream;
        });
      }, function (err: any) {
        console.log('Failed to get local stream', err);
      });*/
      });

  }

  pickUpCall() {
    this.incomingCall = false;
    this.incomingAudio.stop();

    //let n = <any>navigator;
    //n.getUserMedia = n.getUserMedia || n.webkitGetUserMedia || n.mozGetUserMedia;
    this.n.getUserMedia(this.constraints, (stream: MediaStream) => {
      this.call.answer(stream);
      (<HTMLVideoElement>document.getElementById('localVideo')).srcObject = stream;
      this.call.on('stream', function (remoteStream: any) {
        (<HTMLVideoElement>document.getElementById('remoteVideo')).srcObject = remoteStream;
      });
    }, function (err: any) {
      console.log('Failed to get local stream', err);
    });
  }

  hangUpIncomingCall() {
    this.incomingCall = false;
    this.incomingAudio.stop();
  }

  //function to make video calls
  // Not allowing functionality for the merchant??
  
  CallPerson() {
    var peer = this.peer;
    var localStream;
    // var otherID = (<HTMLInputElement>document.getElementById('otherID')).value;
    var otherID = this.model["store"]["PeerId"];
    var constraints = this.constraints;
    this.n.getUserMedia(constraints, function (stream: MediaStream) {
      var call = peer.call(otherID, stream);
      (<HTMLVideoElement>document.getElementById('localVideo')).srcObject = stream;
      call.on('stream', function (remoteStream: MediaStream) {
        (<HTMLVideoElement>document.getElementById('remoteVideo')).srcObject = remoteStream;
      });
    }, function (err: any) {
      console.log('Failed to get local stream', err);
    });
  }

  getLocalVideo() {
    this.constraints.video = {
      facingMode: this.shouldFaceFront ? "user" : "environment",
    }
    this.n.getUserMedia(this.constraints, function (stream: MediaStream) {
      (<HTMLVideoElement>document.getElementById('localVideo')).srcObject = stream;
    }, function (err: any) {
      console.log('Failed to get local stream', err);
    });
  }

  switchCamera() {
    this.shouldFaceFront = !this.shouldFaceFront;
    this.getLocalVideo();
  }

  //mute local microphone
  Mute() {

    let localVideo = <HTMLVideoElement>document.getElementById('localVideo');
    let localstream = <MediaStream>localVideo.srcObject;
    if (localstream.getAudioTracks()[0].enabled) {
      localstream.getAudioTracks()[0].enabled = false;
    } else {
      localstream.getAudioTracks()[0].enabled = true;
    }
  }

  //pause local video
  PauseVideo() {
    let localVideo = <HTMLVideoElement>document.getElementById('localVideo');
    let localstream = <MediaStream>localVideo.srcObject;
    if (localstream.getVideoTracks()[0].enabled) {
      localstream.getVideoTracks()[0].enabled = false;
    } else {
      localstream.getVideoTracks()[0].enabled = true;
    }
  }

  //hangup the call
  Hangup() {
    let remoteVideo = <HTMLVideoElement>document.getElementById('remoteVideo');
    let localVideo = <HTMLVideoElement>document.getElementById('localVideo');
    (<MediaStream>localVideo.srcObject).getTracks().forEach(track => track.stop());
    (<MediaStream>remoteVideo.srcObject).getTracks().forEach(track => track.stop());
    remoteVideo.srcObject = null; localVideo.srcObject = null
  }

  // Login(){
  //   console.log('login fired');
  //   this.socketService.login((<HTMLInputElement>document.getElementById('loginName')).value);
  // }

  UpdateUserList() {
    this.socketService.GetLiveUsers().subscribe((users: any) => {
      console.log('users.length' + users.length);
      this.usersEmit.emit(users);
      this.liveUserCountEvent.emit(users.length);
      //console.log('component Updated Users: ');
      //console.log(users);
      // (<HTMLDivElement>document.getElementById('loggedInUsers')).innerHTML='';
      // users.forEach((user:any) => {
      //   (<HTMLDivElement>document.getElementById('loggedInUsers')).innerHTML += user + '<br>'
      // });
    })
  }
}