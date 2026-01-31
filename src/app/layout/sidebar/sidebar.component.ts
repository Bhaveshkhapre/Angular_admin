import { Component, HostListener } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule
  ],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  isOpen = false;

  menuItems = [
    { icon: 'donut_large', active: false },
    { icon: 'settings', active: false },
    { icon: 'mobile_friendly', active: false },
    { icon: 'vpn_lock', active: false },
    { icon: 'supervised_user_circle', active: false },
    { icon: 'settings', active: true },
    { icon: 'folder_open', active: false }
  ];

  toggleSidebar(): void {
    this.isOpen = !this.isOpen;
  }

  selectItem(item: any): void {
    this.menuItems.forEach(i => i.active = false);
    item.active = true;
    if (window.innerWidth <= 768) this.isOpen = false; // auto close on mobile
  }

  @HostListener('window:resize')
  onResize(): void {
    if (window.innerWidth > 768) {
      this.isOpen = false;
    }
  }
}
