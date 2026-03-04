import { Component, input } from '@angular/core';

@Component({
  selector: 'app-contact-card',
  imports: [],
  templateUrl: './contact-card.html',
  styleUrl: './contact-card.scss',
})
export class ContactCard {
  label = input.required<string>();
  value = input.required<string>();
  href = input<string>('');
}
