import { Component, inject, OnInit } from '@angular/core';
import { Bond, FinInstrumentsGrid } from '../../features/fin-instruments-grid/containers/fin-instruments-grid/fin-instruments-grid';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-data-grid-page',
  imports: [
    FinInstrumentsGrid,

    MatIconModule,
  ],
  templateUrl: './data-grid-page.html',
  styleUrl: './data-grid-page.scss',
})
export class DataGridPageComponent implements OnInit {

  route: ActivatedRoute = inject(ActivatedRoute);
  title: string = this.route.snapshot.data['title'];
  icon: string = this.route.snapshot.data['icon'];

   bonds: Bond[] = [
    { symbol: 'SU26238', name: 'ОФЗ 26238', price: 98.50, change: 0.15, yield: 8.20, maturity: '15.09.2038' },
    { symbol: 'SU26237', name: 'ОФЗ 26237', price: 101.20, change: -0.30, yield: 7.80, maturity: '22.05.2035' },
    { symbol: 'SU26230', name: 'ОФЗ 26230', price: 99.80, change: 0.25, yield: 8.05, maturity: '18.11.2032' },
    { symbol: 'SU26229', name: 'ОФЗ 26229', price: 102.50, change: 0.40, yield: 7.60, maturity: '30.03.2030' },
    { symbol: 'RU000A105WQ9', name: 'Газпром 002Р', price: 97.30, change: -0.20, yield: 9.10, maturity: '12.12.2029' },
    { symbol: 'RU000A106YV1', name: 'Сбербанк 001Р', price: 101.80, change: 0.35, yield: 8.40, maturity: '25.07.2031' },
    { symbol: 'RU000A107BM7', name: 'РЖД 001Р', price: 96.90, change: 0.10, yield: 9.30, maturity: '14.10.2033' },
    { symbol: 'RU000A107VJ6', name: 'Роснефть 001Р', price: 99.20, change: -0.15, yield: 8.90, maturity: '05.04.2034' }
  ];

  ngOnInit(): void {
    this.title = this.route.snapshot.data['title'];
    this.icon = this.route.snapshot.data['icon'];
    console.log('icon', this.icon);
  }
}
