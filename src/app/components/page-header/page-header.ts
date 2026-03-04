import { Component, input } from '@angular/core';
import { Container } from '../container/container';

@Component({
  selector: 'app-page-header',
  imports: [Container],
  templateUrl: './page-header.html',
  styleUrl: './page-header.scss',
})
export class PageHeader {
  eyebrow = input.required<string>();
  title = input.required<string>();
  description = input.required<string>();
}
