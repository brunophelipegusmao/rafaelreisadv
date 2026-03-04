import { Component, input } from '@angular/core';

@Component({
  selector: 'app-container',
  imports: [],
  templateUrl: './container.html',
  styleUrl: './container.scss',
})
export class Container {
  className = input<string>('');

  protected get classes(): string {
    const extra = this.className().trim();
    return extra ? `container ${extra}` : 'container';
  }
}
