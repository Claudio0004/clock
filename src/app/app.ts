import {Component, DestroyRef, inject, OnInit, signal} from '@angular/core';
import {TimeService} from './time.service';
import {NgStyle} from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [
    NgStyle
  ],
  styleUrl: './app.css'
})
export class App implements OnInit {
  private timeService = inject(TimeService);
  private destroyRef = inject(DestroyRef);
  timeLoaded = false;
  error = false;

  hours = Array.from({ length: 12 }, (_, i) => ((i + 3 - 1) % 12) + 1);

  hour = signal(0);
  minute = signal(0);
  second = signal(0);

  ngOnInit(){
    let delay = 0;
    let interval: number;
    const subscription = this.timeService.getCurrentTime().subscribe({
      next: res => {
        this.hour.set(res.hour);
        this.minute.set(res.minute);
        this.second.set(res.seconds);
        delay = 1000 - res.milliSeconds;
      },
      complete: () => {
        this.timeLoaded = true;
        setTimeout(() => {
          this.updateClock();
          interval = setInterval(() => this.updateClock(), 1000)
        }, delay);
      },
      error: () => {
        this.error = true;
      }
    })

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe()
      if(interval){
        clearInterval(interval);
      }
    });
  }

  updateClock(){
    this.second.update(old => (old + 1)%60);
    if(this.second()===0){
      this.minute.update(old => (old + 1)%60);
      if(this.minute()===0){
        this.hour.update(old => (old + 1)%12);
      }
    }
  }
}
