import { inject, Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {catchError, map, of, timeout} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TimeService {
  private httpClient = inject(HttpClient);

  getCurrentTime(){
    return this.httpClient.get('https://timeapi.io/api/time/current/zone?timeZone=Europe%2FAmsterdam')
      .pipe(
        timeout(3000),
        map((response: any) => {
          return {
            hour: response.hour,
            minute: response.minute,
            seconds: response.seconds,
            milliSeconds: response.milliSeconds,
          };
        }),
        catchError(err => {
          // fallback: use local system time if API call fails
          const localDate = new Date();

          return of({
            hour: localDate.getHours(),
            minute: localDate.getMinutes(),
            seconds: localDate.getSeconds(),
            milliSeconds: localDate.getMilliseconds()
          });
        })
      );
  }
}
