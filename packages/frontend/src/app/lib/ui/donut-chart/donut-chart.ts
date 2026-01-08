import { Component, computed, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { MatTooltipModule } from '@angular/material/tooltip';
import { SEGMENT_COLORS } from '../../../shared/constants/segment-colors';

type DonutData = {
  symbol: string;
  percent: number;
};

type ComputedSegments = {
  symbols: string[];
  percents: number[];
  startAngles: number[];
  endAngles: number[];
  colors: string[];
  tooltips: string[];
  total: number;
};

@Component({
  selector: 'app-donut-chart',
  imports: [
    DecimalPipe,

    MatTooltipModule,
  ],
  templateUrl: './donut-chart.html',
  styleUrl: './donut-chart.scss',
})
export class DonutChartComponent {
  sourceChartData = input.required<DonutData[]>();

  computedSegments = computed<ComputedSegments>(() => {
    const data = this.sourceChartData();
    const symbols: string[] = [];
    const percents: number[] = [];
    const colors: string[] = [];
    const tooltips: string[] = [];

    for (let i = 0, length = data.length; i < length; i++) {
      symbols[i] = data[i].symbol;
      percents[i] = data[i].percent;
      colors[i] = this.getSegmentColor(i);
      tooltips[i] = this.getSegmentTooltip(symbols[i], percents[i]);

      if (symbols.length !== percents.length) {
        throw new Error('Data integrity check failed: arrays length mismatch');
      }
    }

    const startAngles = this.getStartAnglesArray(percents);
    const endAngles = this.getEndAnglesArray(percents);
    const total = percents.reduce((sum, i) => sum + i, 0);

    return {
      symbols,
      percents,
      startAngles,
      endAngles,
      colors,
      tooltips,
      total
    }
  });

  // Метод для вычисления массива начальных углов сегментов
  getStartAnglesArray(percentsArray: number[]): number[] {
    if (!percentsArray) return [];
    const resArr: number[] = [];
    const sourceDataLength = percentsArray.length;
    let total = 0;

    for (let i = 0; i < sourceDataLength; i++) {
      resArr[i] = (total / 100) * 360;
      total += percentsArray[i];
    }
    return resArr;
  }

  // Метод для вычисления массива конечных углов сегментов
  getEndAnglesArray(percentsArray: number[]): number[] {
    if (!percentsArray) return [];
    const resArr: number[] = [];
    const sourceDataLength = percentsArray.length;
    let total = 0;

    for (let i = 0; i < sourceDataLength; i++) {
      total += percentsArray[i];
      resArr[i] = (total / 100) * 360;
    }
    return resArr;
  }

  // цвет сегмента с учетом индекса
  getSegmentColor(index: number): string {
    return SEGMENT_COLORS[index % SEGMENT_COLORS.length];
  }

  getSegmentTooltip(symbol: string, targetPercent: number): string {
    console.log('symbol', symbol, targetPercent);
    return `${symbol}: ${targetPercent}% of portfolio`;
  }

}
