import { Component, inject, input } from '@angular/core';

@Component({
  selector: 'app-daily-forcast',
  imports: [],
  templateUrl: './daily-forcast.html',
  styleUrl: './daily-forcast.css'
})
export class DailyForcast {
  data = input.required<any>()
}
