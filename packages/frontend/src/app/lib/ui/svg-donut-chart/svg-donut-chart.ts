import { DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { MatTooltipModule } from '@angular/material/tooltip';
import { SEGMENT_COLORS } from '../../../shared/constants/segment-colors';

const RADIUS = 100;
const INNER_RADIUS = 50;
const CENTER_X = 100;
const CENTER_Y = 100;
// Начинаем с 3-х часов на часовом циферблате или с 0 градусов на координатной окружности
const START_ANGLE = 0;

type DonutData = {
  symbol: string;
  percent: number;
};

type SegmentData = {
  path: string;
  tooltip: string;
  color: string;
  percent: number;
  symbol: string;
};

@Component({
  selector: 'app-svg-donut-chart',
  imports: [
    DecimalPipe,
    MatTooltipModule,
  ],
  templateUrl: './svg-donut-chart.html',
  styleUrl: './svg-donut-chart.scss',
})
export class SvgDonutChartComponent {
  sourceChartData = input.required<DonutData[]>();

  protected readonly computedSegments = computed<SegmentData[]>(() => {
    const data = this.sourceChartData();
    if (!data.length) return [];

    let currentAngle = START_ANGLE;

    return data.map((item, index) => {
      const segment = this.createSegmentData(item, index, currentAngle);
      currentAngle += this.calculateAngle(item.percent);
      return segment;
    });
  });

  // Общий процент для центра
  protected readonly totalAllocation = computed(() => {
    const data = this.sourceChartData();
    return data.reduce((sum, item) => sum + item.percent, 0);
  });

  // Данные для легенды
  protected readonly computedLegendData = computed(() => {
    return this.computedSegments().map(segment => ({
      symbol: segment.symbol,
      percent: segment.percent,
      color: segment.color
    }));
  });

  // вычисление угла по проценту
  private calculateAngle(percent: number): number {
    return percent / 100 * 360;
  }

  // преобразование градусов в радианы
  private degreesToRadians(degrees: number): number {
    return degrees * Math.PI / 180;
  }

  // создание SVG path
  private createPath(startAngle: number, endAngle: number): string {
    const startRad = this.degreesToRadians(startAngle);
    const endRad = this.degreesToRadians(endAngle);

    const x1 = CENTER_X + RADIUS * Math.cos(startRad);
    const y1 = CENTER_Y + RADIUS * Math.sin(startRad);
    const x2 = CENTER_X + RADIUS * Math.cos(endRad);
    const y2 = CENTER_Y + RADIUS * Math.sin(endRad);

    const x3 = CENTER_X + INNER_RADIUS * Math.cos(endRad);
    const y3 = CENTER_Y + INNER_RADIUS * Math.sin(endRad);
    const x4 = CENTER_X + INNER_RADIUS * Math.cos(startRad);
    const y4 = CENTER_Y + INNER_RADIUS * Math.sin(startRad);

    const angle = endAngle - startAngle;
    const largeArcFlag = angle > 180 ? 1 : 0;

    return [
      // MoveTo: начать с точки (x1,y1)
      `M ${x1} ${y1}`,
      // Arc: по внешнему кругу
      `A ${RADIUS} ${RADIUS} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
      // LineTo: к внутреннему кругу
      `L ${x3} ${y3}`,
      // Arc: по внутреннему кругу
      `A ${INNER_RADIUS} ${INNER_RADIUS} 0 ${largeArcFlag} 0 ${x4} ${y4}`,
      // ClosePath: замкнуть путь
      'Z'
    ].join(' ');
  }

  // получение цвета сегмента
  private getSegmentColor(index: number): string {
    return SEGMENT_COLORS[index % SEGMENT_COLORS.length];
  }

  // создание текста для тултипа
  private getSegmentTooltip(symbol: string, percent: number): string {
    return `${symbol}: ${percent}% of portfolio`;
  }

  // создание объекта данных сегмента
  private createSegmentData(item: DonutData, index: number, startAngle: number): SegmentData {
    const percent = item.percent;
    const angle = this.calculateAngle(percent);
    const endAngle = startAngle + angle;

    return {
      path: this.createPath(startAngle, endAngle),
      tooltip: this.getSegmentTooltip(item.symbol, percent),
      color: this.getSegmentColor(index),
      percent,
      symbol: item.symbol
    };
  }
}
