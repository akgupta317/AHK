import { Component, OnInit, AfterViewInit, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import Peer from 'peerjs';
import { SocketioService } from 'src/app/shared/services/socketio.service';



@Component({
  selector: 'app-video',
  templateUrl: './video.component.html',
  styleUrls: ['./video.component.scss']
})
export class VideoComponent implements OnInit, AfterViewInit {
  
  @Input() peer:Peer;
  myPeerID:string; 
  showInfo: boolean;
  showSelfVideo: boolean;
  call: Peer.MediaConnection;
  shouldFaceFront: boolean = true;
  constraints:MediaStreamConstraints = {
    video: {
      facingMode: "user",
    }, 
    audio: false
  };
  model: any = {}
  n = <any>navigator;
  
  private socketService = new SocketioService
  constructor(private activeModal:NgbActiveModal) { }

  ngOnInit() {    
    this.showInfo = true;
    this.n.getUserMedia = this.n.getUserMedia || this.n.webkitGetUserMedia || this.n.mozGetUserMedia;

  }

  ngAfterViewInit(){

  //  this.peer = new Peer();
  /*
   var  option:Peer.PeerJSOption={config: {'iceServers': [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' },
      { urls: 'stun:stun3.l.google.com:19302' },
      { urls: 'stun:stun4.l.google.com:19302' }
    ]
  }}
  this.peer = new Peer(option);
  */

  console.log(this.peer.id);

    /*setTimeout(() => {
      this.myPeerID=this.peer.id;//taking a while to fetch from the internet
      //this.socketService.login(this.myPeerID);
    }, 1000);
    this.peer.on('connection',function(connection:any){
      connection.on('data',function(data:any){
        // console.log(data);        
      })
    });*/

    var n =<any>navigator;
    n.getUserMedia = n.getUserMedia || n.webkitGetUserMedia || n.mozGetUserMedia;
    let constraints = this.constraints;
    this.peer.on('call', function(call:any) {
      n.getUserMedia(constraints, function(stream:any) {
        call.answer(stream); 
        (<HTMLVideoElement>document.getElementById('localVideo')).classList.toggle("video-border");
        (<HTMLVideoElement>document.getElementById('localVideo')).srcObject=stream;
        call.on('stream', function(remoteStream:any) {
          (<HTMLVideoElement>document.getElementById('remoteVideo')).srcObject=remoteStream;
        });
      }, function(err:any) {
        console.log('Failed to get local stream' ,err);
      });
    });
  }

  //function to make video calls
  CallPerson() {    
    this.showInfo = false;

    // let callReceived: boolean = false;
    var peer = this.peer;
    var localStream;
    //var otherID = (<HTMLInputElement>document.getElementById('otherID')).value;
    var otherID =  this.model["store"]["PeerId"];
    this.n.getUserMedia(this.constraints, (stream:MediaStream) => {
      var call = peer.call(otherID, stream);
      this.call = call;
      // setTimeout(() => {
      //   console.log("Call", callReceived);
      //   if (!callReceived) {
      //     alert("Call declined.")
      //   }
      // }, 5000);
      (<HTMLVideoElement>document.getElementById('localVideo')).classList.toggle("video-border");
      (<HTMLVideoElement>document.getElementById('localVideo')).srcObject=stream;
      call.on('stream', function(remoteStream:MediaStream) {
        // callReceived = true;
        (<HTMLVideoElement>document.getElementById('remoteVideo')).srcObject = remoteStream;
      });

      call.on("close", () => {
        this.Hangup();
        console.log("Closed call")
      });

    }, function(err:any) {
      console.log('Failed to get local stream' ,err);
    });
  }

  getLocalVideo() {
    this.constraints.video = {
      facingMode: this.shouldFaceFront ? "user" : "environment"
    }
    this.n.getUserMedia(this.constraints, (stream:MediaStream) => {
      (<HTMLVideoElement>document.getElementById('localVideo')).srcObject=stream;
    }, function(err:any) {
      console.log('Failed to get local stream' ,err);
    });
  }

  switchCamera() {
    this.shouldFaceFront = !this.shouldFaceFront;
    this.getLocalVideo();
  }

  //mute local microphone
  Mute(){

    let localVideo = <HTMLVideoElement>document.getElementById('localVideo');
    let localstream = <MediaStream>localVideo.srcObject;
    if(localstream.getAudioTracks()[0].enabled){
      localstream.getAudioTracks()[0].enabled=false;
    }else{
      localstream.getAudioTracks()[0].enabled=true;
    }
  }

  //pause local video
  PauseVideo(){
    let localVideo = <HTMLVideoElement>document.getElementById('localVideo');
    let localstream = <MediaStream>localVideo.srcObject;
    if(localstream.getVideoTracks()[0].enabled){
      localstream.getVideoTracks()[0].enabled=false;
    }else{
      localstream.getVideoTracks()[0].enabled=true;
    }
  }

  //hangup the call
  Hangup(){
    this.showInfo = true;
    let localVideo = (<HTMLVideoElement>document.getElementById('localVideo'));
    localVideo.classList.remove("video-border");
    console.log(localVideo);
    let remoteVideo = <HTMLVideoElement>document.getElementById('remoteVideo');
    (<MediaStream>localVideo.srcObject).getTracks().forEach(track=>track.stop());
    (<MediaStream>remoteVideo.srcObject).getTracks().forEach(track=>track.stop());
    remoteVideo.srcObject=null;localVideo.srcObject=null
    this.call.close();
  }


  CloseWindow(){
    this.activeModal.close();
    
  }
  // Login(){
  //   console.log('login fired');
  //   this.socketService.login((<HTMLInputElement>document.getElementById('loginName')).value);
  // }




}