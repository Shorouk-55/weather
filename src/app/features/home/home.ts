import { Component, computed, DestroyRef, inject, Signal, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { Data } from '../../core/data';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { map, switchMap, filter, debounceTime, catchError, EMPTY, tap, finalize } from 'rxjs';
import { DayInterface } from './day-interface';
import { HourInterface } from './hour-interface';
import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { ScrollerModule } from 'primeng/scroller';
import { HourlyForecast } from './components/hourly-forecast/hourly-forecast';
import { DailyForcast } from './components/daily-forcast/daily-forcast';
import { ProgressSpinner } from 'primeng/progressspinner';

@Component({
  selector: 'app-home',
  imports: [InputTextModule, FormsModule, HourlyForecast, ScrollerModule,
    DailyForcast, NgTemplateOutlet, ProgressSpinner],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  private readonly dataservise = inject(Data)
  private destroRef = inject(DestroyRef)
  city: WritableSignal<string> = signal('cairo')
  isLoading = signal(false)
  firstLoad: WritableSignal<boolean> = signal(true)
  data = toSignal(
    toObservable(this.city).pipe(
      filter(cityName => cityName.trim().length > 0),
      debounceTime(300),
      tap(() => {
        if (this.firstLoad()) {
          this.isLoading.set(true)
        }
      }
      ),
      switchMap(cityName =>
        this.dataservise.data(cityName).pipe(
          map(res => {
            console.log('API Response:', res);
            return res;
          }),
          catchError(err => {
            return EMPTY;
          }), finalize(() => {
            if (this.firstLoad) {
              this.isLoading.set(false);
              this.firstLoad.set(false);
            }
          }
          )
        )
      )
    ),
    {
      initialValue: {
        forecast: { forecastday: [{ hour: [], day: [] }] },

      }
    }
  );
  days = computed<DayInterface[]>(() => { return this.data()?.forecast?.forecastday ?? [] })
  hours = computed<HourInterface[]>(() => { return this.data()?.forecast?.forecastday?.hour ?? [] })











}

