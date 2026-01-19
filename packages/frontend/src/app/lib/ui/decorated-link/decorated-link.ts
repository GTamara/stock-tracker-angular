import { Component, input } from '@angular/core';

@Component({
  selector: 'app-decorated-link',
  imports: [],
  templateUrl: './decorated-link.html',
  styleUrl: './decorated-link.scss',
})
export class DecoratedLinkComponent {

  title = input<string>('');
  fontSize = input<string>('1.5rem');
  fontWeight = input<number>(700);
}
