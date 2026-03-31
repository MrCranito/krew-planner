import { Component, input, output } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ToolbarModule } from 'primeng/toolbar';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';
import { BadgeModule } from 'primeng/badge';

@Component({
  selector: 'krew-app-bar',
  standalone: true,
  imports: [RouterModule, ToolbarModule, ButtonModule, AvatarModule, BadgeModule],
  templateUrl: './app-bar.html',
  styleUrl: './app-bar.scss',
})
export class AppBarComponent {
  appName = input('Krew');
  userInitials = input('KW');
  userAvatarUrl = input<string | undefined>(undefined);
  notificationCount = input(0);

  menuToggle = output<void>();
  notificationClick = output<void>();
  userClick = output<void>();
}
