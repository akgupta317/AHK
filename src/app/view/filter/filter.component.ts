import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-card-filter',
  templateUrl: './filter.component.html',
})
export class FilterComponent {
  @Input() card:any;

}