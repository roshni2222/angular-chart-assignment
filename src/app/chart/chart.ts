import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ChartOptions {
  type: 'line' | 'column' | 'pie';
  title: string;
  series: {
    name: string;
    value: number;
    color: string;
  }[];
}

@Component({
  selector: 'io-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chart.html',
  styleUrls: ['./chart.css']
})
export class Chart {

  @Input() chartOptions!: ChartOptions;

  get maxValue(): number {
    return Math.max(...this.chartOptions.series.map(s => s.value));
  }

  get pieGradient(): string {
    const total = this.chartOptions.series
      .reduce((sum, item) => sum + item.value, 0);

    let current = 0;

    return `conic-gradient(${this.chartOptions.series.map(item => {
      const start = (current / total) * 360;
      current += item.value;
      const end = (current / total) * 360;
      return `${item.color} ${start}deg ${end}deg`;
    }).join(',')})`;
  }

}
