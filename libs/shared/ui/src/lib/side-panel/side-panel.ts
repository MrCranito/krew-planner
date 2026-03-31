import { Component, input, output } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BadgeModule } from 'primeng/badge';

export interface SidePanelItem {
  label: string;
  /** PrimeIcons class e.g. 'pi pi-home' */
  icon: string;
  routerLink: string;
  badge?: string;
  /** Use exact matching for routerLinkActive (default true for '/') */
  exact?: boolean;
}

export interface SidePanelSection {
  title?: string;
  items: SidePanelItem[];
}

@Component({
  selector: 'krew-side-panel',
  standalone: true,
  imports: [RouterModule, BadgeModule],
  templateUrl: './side-panel.html',
  styleUrl: './side-panel.scss',
})
export class SidePanelComponent {
  appName = input('Krew');
  sections = input<SidePanelSection[]>([]);
  /** Controls visibility on mobile — ignored on desktop (always visible) */
  open = input(false);

  closed = output<void>();
}
