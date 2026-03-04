import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface HeroStat {
  value: string;
  label: string;
}

@Component({
  selector: 'app-hero-section',
  imports: [RouterLink],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.scss',
})
export class HeroSection {
  title = input.required<string>();
  subtitle = input.required<string>();
  description = input.required<string>();
  primaryCtaText = input.required<string>();
  primaryCtaHref = input.required<string>();
  secondaryCtaText = input.required<string>();
  secondaryCtaHref = input.required<string>();
  statsTitle = input.required<string>();
  statsDescription = input.required<string>();
  stats = input<HeroStat[]>([]);
}
