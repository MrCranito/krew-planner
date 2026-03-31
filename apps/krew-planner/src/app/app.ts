import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NxWelcome } from './nx-welcome';
import { AppBarComponent, SidePanelComponent, SidePanelSection } from '@krew-planner/ui';

@Component({
  imports: [NxWelcome, RouterModule, AppBarComponent, SidePanelComponent],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected sidebarOpen = signal(false);

  protected navSections: SidePanelSection[] = [
    {
      items: [
        { label: 'Tableau de bord', icon: 'pi pi-home', routerLink: '/', exact: true },
        { label: 'Mes Krews', icon: 'pi pi-calendar', routerLink: '/krews' },
        { label: 'Équipe', icon: 'pi pi-users', routerLink: '/team' },
      ],
    },
    {
      title: 'Gestion',
      items: [
        { label: 'Activités', icon: 'pi pi-star', routerLink: '/activities' },
        { label: 'Partenaires', icon: 'pi pi-building', routerLink: '/partners' },
      ],
    },
    {
      title: 'Compte',
      items: [
        { label: 'Paramètres', icon: 'pi pi-cog', routerLink: '/settings' },
      ],
    },
  ];

  protected onMenuToggle(): void {
    this.sidebarOpen.update(open => !open);
  }

  protected onNotificationClick(): void {
    console.log('notifications clicked');
  }

  protected onUserClick(): void {
    console.log('user menu clicked');
  }
}
