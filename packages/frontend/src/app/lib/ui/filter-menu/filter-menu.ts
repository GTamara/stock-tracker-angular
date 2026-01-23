import { Component, computed, input, InputSignal, output, OutputEmitterRef } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { SortCode, SortField, SortState } from '@features/dashboard/types/fin-instrument-types';
import { TranslocoPipe } from '@ngneat/transloco';



@Component({
  selector: 'app-filter-menu',
  imports: [
    TranslocoPipe,

    MatIconModule,
    MatMenuModule,
  ],
  templateUrl: './filter-menu.html',
  styleUrl: './filter-menu.scss',
})
export class FilterMenuComponent {

  fields: InputSignal<SortField[]> = input.required();
  sortState: InputSignal<SortState> = input.required();
  changeSort: OutputEmitterRef<SortState> = output<SortState>();

  protected readonly computedFields = computed(() => {
    const fields = this.fields();

    return fields.map((field) => ({
      ...field,
      icon: this.getSortIcon(field.code),
    }));
  });

  // Получение иконки сортировки
  getSortIcon(field: SortCode): string {
    const sort = this.sortState();

    if (sort.field.code !== field) {
      return 'unfold_more';
    }
    return sort.direction === 'asc' ? 'arrow_upward' : 'arrow_downward';
  }

  // Изменение сортировки
  handleChangeSort(field: SortField): void {
    const sort = this.sortState();
    if (sort.field === field) {
      // Переключение направления, если поле то же
      sort.direction =
        sort.direction === 'asc' ? 'desc' : 'asc';
    } else {
      // Новое поле, сбрасываем направление
      sort.field = field;
      sort.direction = 'asc';
    }

    this.changeSort.emit(sort);
  }
}
