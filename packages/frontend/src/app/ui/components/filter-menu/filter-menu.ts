import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { SortCode, SortField, SortState } from '../../types/fin-instrument-types';



@Component({
  selector: 'app-filter-menu',
  imports: [
    MatIconModule,
    MatMenuModule,
  ],
  templateUrl: './filter-menu.html',
  styleUrl: './filter-menu.scss',
})
export class FilterMenuComponent {

  fields: InputSignal<SortField[]> = input.required();
  changeSort: OutputEmitterRef<SortState> = output<SortState>();

  // Состояние сортировки
  sortState: SortState = {
    field: {
      title: 'По инструменту',
      code: 'symbol',
    },
    direction: 'asc',
  };

  // Получение иконки сортировки
  getSortIcon(field: SortCode): string {
    if (this.sortState.field.code !== field) {
      return 'unfold_more';
    }
    return this.sortState.direction === 'asc' ? 'arrow_upward' : 'arrow_downward';
  }

  // Изменение сортировки
  handleChangeSort(field: SortField): void {
    if (this.sortState.field === field) {
      // Переключение направления, если поле то же
      this.sortState.direction =
        this.sortState.direction === 'asc' ? 'desc' : 'asc';
    } else {
      // Новое поле, сбрасываем направление
      this.sortState.field = field;
      this.sortState.direction = 'asc';
    }

    this.changeSort.emit(this.sortState);
  }
}
