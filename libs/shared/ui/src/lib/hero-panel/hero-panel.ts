import { Component, input, output } from '@angular/core';
import { NgClass } from '@angular/common';

export interface HeroPanelItem {
  /** Emoji string (e.g. '🧗') or a PrimeIcons class (e.g. 'pi pi-calendar') */
  icon: string;
  title: string;
  subtitle?: string;
  tag?: string;
}

@Component({
  selector: 'krew-hero-panel',
  standalone: true,
  imports: [NgClass],
  templateUrl: './hero-panel.html',
  styleUrl: './hero-panel.scss',
})
export class HeroPanelComponent {
  title = input('On fait un Krew ? 🔥');
  subtitle = input("Organisez vos activités d'équipe en quelques clics");
  ctaLabel = input('Créer un Krew');
  items = input<HeroPanelItem[]>([]);

  ctaClick = output<void>();

  isPrimeIcon(icon: string): boolean {
    return icon.startsWith('pi ');
  }
}
