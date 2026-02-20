import { Component } from '@angular/core';
import { Chart } from './chart/chart';
import { ChartOptions } from './chart/chart';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Chart],
  templateUrl: './app.html',
})
export class App {

  options: ChartOptions = {
    type: 'line',
    title: 'Weekly Sales',
    series: [
      { name: 'Mon', value: 10, color: 'red' },
      { name: 'Tue', value: 20, color: 'blue' },
      { name: 'Wed', value: 30, color: 'green' }
    ]
  };

}


