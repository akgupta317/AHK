import { CalendarOptions } from '@fullcalendar/angular'; 
import { Component,  OnInit } from '@angular/core';



@Component({
    selector: 'app-meeting-scheduler',
    templateUrl: './meeting-scheduler.html'
})
export class MeetingSchedulerComponent implements OnInit {
    ngOnInit(){}
    calendarOptions: CalendarOptions = {
        initialView: 'dayGridMonth',
        dateClick: this.handleDateClick.bind(this), // bind is important!
        events: [
          {start: '2021-05-18 13:00',end:'2021-05-18 02:00' },
          {start: '2021-05-18 03:00',end:'2021-05-18 02:00' },
          
        ]
      };
      handleDateClick(arg) {
        alert('date click! ' + arg.dateStr)
      }
}