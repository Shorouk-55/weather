import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Signal } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Data {
  private readonly http = inject(HttpClient)
  data(city: any): Observable<any> {
    return this.http.get(`https://api.weatherapi.com/v1/forecast.json?key=647fdb804cb6461a9a2123428232302&q=${city}&days=3`)
  }

}
