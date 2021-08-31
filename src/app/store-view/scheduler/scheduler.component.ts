import { CalendarOptions } from '@fullcalendar/angular'; 
import { Component, OnInit } from '@angular/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin  from '@fullcalendar/timegrid';
import { SchedulerService } from './scheduler.service';




@Component({
    selector: 'app-scheduler',
    templateUrl: './scheduler.component.html'
})
export class SchedulerComponent implements OnInit {
   MeetingModel:any;

    constructor(private _schedulerService:SchedulerService){

    }
    ngOnInit(){ 
      this.LoadMeetingStore();
    }
    
    calendarOptions: CalendarOptions = {
        initialView: 'dayGridMonth',
        dateClick: this.handleDateClick.bind(this),
        eventClick:this.eventClick.bind(this), // bind is important!
        events: [
          // {start: '2021-06-20 13:00',end:'2021-06-20 02:00',title:"ankit"},
          // {start: '2021-06-20 03:00',end:'2021-06-20 02:00',title:"gupta" },
          // {start: '2021-06-20 18:00',end:'2021-06-20 02:00',title:"Ajay"},
        ],
        headerToolbar:{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,dayGridDay,dayGridWeek'
        },
        plugins:[dayGridPlugin]
      };

      handleDateClick(arg) {
        alert('date click! ' + arg.dateStr)
      }
      eventClick(arg){
        alert('date click! ' + arg)
      }

      LoadMeetingStore(){
        this._schedulerService.GetMeetingsForStore().subscribe(res=>{
            res.forEach(element => {
              let event={
                'start':element['datetime']
              };
              this.MeetingModel.push(event);
            });
            this.calendarOptions.events=this.MeetingModel;
        })
      }
    }
