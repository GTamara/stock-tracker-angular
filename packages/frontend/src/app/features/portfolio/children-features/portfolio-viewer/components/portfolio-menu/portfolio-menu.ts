import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { Router } from '@angular/router';
import { TranslocoPipe } from '@ngneat/transloco';

@Component({
  selector: 'app-portfolio-menu',
  imports: [
    TranslocoPipe,

    MatDividerModule,
    MatMenuModule,
    MatIconModule,
    MatButtonModule,
  ],
  templateUrl: './portfolio-menu.html',
  styleUrl: './portfolio-menu.scss',
})
export class PortfolioMenuComponent {

  private readonly router = inject(Router);

  // Обработчики действий
  onEdit(): void {
    this.router.navigate(['/portfolio', 'edit']);
  }

  onDuplicate(): void {
    console.log('Duplicate portfolio');
  }

  onDelete(): void {
    console.log('Delete portfolio');
  }

}
