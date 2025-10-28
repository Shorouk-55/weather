import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { DayInterface } from '../../day-interface';

@Component({
  selector: 'app-hourly-forecast',
  imports: [DatePipe],
  templateUrl: './hourly-forecast.html',
  styleUrl: './hourly-forecast.css'
})
export class HourlyForecast {
  days = input.required<DayInterface[]>();
}
