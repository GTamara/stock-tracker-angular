import { AsyncPipe, CommonModule, CurrencyPipe, DecimalPipe, PercentPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatError, MatFormFieldModule, MatHint, MatLabel } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BehaviorSubject, debounceTime, map, Observable, of, Subject, takeUntil } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { PortfolioSummaryComponent } from '../../components/portfolio-summary/portfolio-summary';
import { PortfolioBuilderFormService } from '../../services/portfolio-builder-form-service/portfolio-builder-form-service';
import { Instrument } from '../../../../../../core/models/financial-instrument';
import { PortfolioAsset } from '../../../../types/types';
import { MOCK_INSTRUMENTS } from '../../../../types/mock-data';

@Component({
  selector: 'app-portfoilo-builder',
  imports: [
    PortfolioSummaryComponent,

    CommonModule,
    ReactiveFormsModule,
    DecimalPipe,
    AsyncPipe,
    CurrencyPipe,
    PercentPipe,

    MatCardModule,
    MatIconModule,
    MatHint,
    MatLabel,
    MatError,
    MatTooltipModule,
    MatChipsModule,
    MatFormFieldModule,
    MatAutocompleteModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './portfoilo-builder.html',
  styleUrl: './portfoilo-builder.scss',
})
export class PortfolioBuilderComponent {

  private readonly formService = inject(PortfolioBuilderFormService);

  portfolioForm: FormGroup;

  // Фильтрованные опции для автодополнения
  filteredOptions$: Observable<Instrument[]> = of([]);

  totalAllocation$ = new BehaviorSubject<number>(0);
  estimatedValue$ = new BehaviorSubject<number>(0);
  private destroy$ = new Subject<void>();

  constructor(private fb: FormBuilder) {
    // Инициализация формы
    this.portfolioForm = this.fb.group({
      name: this.fb.control<string>(
        'My Investment Portfolio',
        [Validators.required, Validators.maxLength(50)],
      ),
      description: this.fb.control<string>('Long-term growth portfolio with tech focus'),
      assets: this.fb.array<PortfolioAsset>([], { validators: [this.formService.validateAssets] })
    });

    // Валидатор на всю форму
    this.portfolioForm.setValidators([
      this.formService.validatePortfolioAllocation.bind(this),
      this.formService.validateOverConcentration.bind(this),
      this.formService.validateDiversification.bind(this)
    ]);
  }

  ngOnInit(): void {
    // Добавляем начальные моковые активы
    this.addMockAssets();

    // Настройка автодополнения
    this.setupAutocomplete();

    // Подписка на изменения для вычислений
    this.setupCalculations();

    // Логирование изменений формы
    this.portfolioForm.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(values => {
        console.log('Form changed:', values);
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // ========== GETTERS ==========
  get assets(): FormArray {
    return this.portfolioForm.get('assets') as FormArray;
  }

  // ========== FORM ARRAY METHODS ==========
  createAssetGroup(asset: PortfolioAsset): FormGroup {
    return this.fb.group({
      symbol: [asset.symbol || '', [
        Validators.required,
        this.formService.validateSymbolExists.bind(this)
      ]],
      quantity: [asset.quantity || 1, [
        Validators.required,
        Validators.min(1),
        Validators.max(1000000)
      ]],
      targetPercent: [asset.targetPercent || 0, [
        Validators.required,
        Validators.min(0.1),
        Validators.max(100)
      ]],
      purchasePrice: [asset.purchasePrice || null, [
        Validators.min(0)
      ]]
    });
  }

  addAsset(asset: PortfolioAsset = {} as PortfolioAsset): void {
    this.assets.push(this.createAssetGroup(asset));
  }

  removeAsset(index: number): void {
    if (this.assets.length > 1) {
      this.assets.removeAt(index);
    }
  }

  addMockAssets(): void {
    // Добавляем несколько моковых активов для демонстрации
    this.addAsset({ symbol: 'GAZP', quantity: 100, targetPercent: 30, purchasePrice: 175.50 });
    this.addAsset({ symbol: 'SBER', quantity: 50, targetPercent: 25, purchasePrice: 270.00 });
    this.addAsset({ symbol: 'BTC', quantity: 0.1, targetPercent: 25, purchasePrice: 4200000 });
    this.addAsset({ symbol: 'GOLD', quantity: 10, targetPercent: 20, purchasePrice: 6500 });
  }

  // ========== AUTОCOMPLETE ==========
  private setupAutocomplete(): void {
    this.filteredOptions$ = this.portfolioForm.valueChanges.pipe(
      map(value => {
        const search = value.assets?.[value.assets.length - 1]?.symbol || '';
        return this.filterInstruments(search);
      })
    );
  }

  private filterInstruments(value: string): Instrument[] {
    const filterValue = value.toLowerCase();
    return MOCK_INSTRUMENTS.filter(instrument =>
      instrument.symbol.toLowerCase().includes(filterValue) ||
      instrument.name.toLowerCase().includes(filterValue)
    ).slice(0, 10); // Ограничиваем 10 результатами
  }


  // ========== CALCULATIONS ==========
  private setupCalculations(): void {
    // Вычисление общей аллокации
    this.assets.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(assets => {
        const total = assets.reduce((sum: number, asset: PortfolioAsset) =>
          sum + (asset.targetPercent || 0), 0
        );
        this.totalAllocation$.next(total);
      });

    // Вычисление оценочной стоимости
    this.assets.valueChanges
      .pipe(
        takeUntil(this.destroy$),
        debounceTime(300)
      )
      .subscribe(assets => {
        const totalValue = assets.reduce((sum: number, asset: PortfolioAsset) => {
          const instrument = MOCK_INSTRUMENTS.find(i => i.symbol === asset.symbol);
          const currentPrice = instrument?.price || 0;
          return sum + (asset.quantity || 0) * currentPrice;
        }, 0);
        this.estimatedValue$.next(totalValue);
      });
  }

  // ========== UI HELPERS ==========
  getAssetErrors(index: number): boolean {
    const assetGroup = this.assets.at(index);
    return assetGroup.invalid && (assetGroup.dirty || assetGroup.touched);
  }

  getAssetInfo(index: number): Instrument | null {
    const symbol = this.assets.at(index).get('symbol')?.value;
    return MOCK_INSTRUMENTS.find(instr => instr.symbol === symbol) || null;
  }

  // ========== FORM ACTIONS ==========
  onSubmit(): void {
    if (this.portfolioForm.invalid) {
      // Помечаем все поля как touched чтобы показать ошибки
      this.markAllAsTouched();
      return;
    }

    const formValue = this.portfolioForm.value;
    console.log('Portfolio submitted:', formValue);

    // Здесь будет HTTP запрос на сохранение
    alert(`Portfolio "${formValue.name}" created successfully!`);

    // Сброс формы после успешного сохранения
    this.resetForm();
  }

  saveAsDraft(): void {
    const draft = this.portfolioForm.value;
    localStorage.setItem('portfolio_draft', JSON.stringify(draft));
    console.log('Draft saved:', draft);
    alert('Draft saved to local storage!');
  }

  resetForm(): void {
    // Очищаем массив активов
    while (this.assets.length !== 0) {
      this.assets.removeAt(0);
    }

    // Сбрасываем форму
    this.portfolioForm.reset({
      name: 'My Investment Portfolio',
      description: ''
    });

    // Добавляем заново моковые активы
    this.addMockAssets();

    console.log('Form reset');
  }

  private markAllAsTouched(): void {
    Object.keys(this.portfolioForm.controls).forEach(key => {
      const control = this.portfolioForm.get(key);
      if (control instanceof FormArray) {
        control.controls.forEach(group => {
          Object.keys((group as FormGroup).controls).forEach(subKey => {
            group.get(subKey)?.markAsTouched();
          });
        });
      } else {
        control?.markAsTouched();
      }
    });
  }
}
