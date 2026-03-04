import { Component, input } from '@angular/core';

@Component({
  selector: 'app-highlight-card',
  imports: [],
  templateUrl: './highlight-card.html',
  styleUrl: './highlight-card.scss',
})
export class HighlightCard {
  title = input.required<string>();
  description = input.required<string>();
}
