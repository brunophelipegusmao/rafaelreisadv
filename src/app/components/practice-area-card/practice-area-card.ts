import { Component, input } from '@angular/core';

@Component({
  selector: 'app-practice-area-card',
  imports: [],
  templateUrl: './practice-area-card.html',
  styleUrl: './practice-area-card.scss',
})
export class PracticeAreaCard {
  title = input.required<string>();
  description = input.required<string>();
}
