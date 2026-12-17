
import { Component, HostListener, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {

  menuOpen = false;
  activeSection = 'home';

  sections = [
    'home',
    'about',
    'experience',
    'businesses',
    'global-operations',
    'contact'
  ];

  constructor(@Inject(DOCUMENT) private document: Document) {}

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  navigateToSection(section: string): void {
    this.activeSection = section;
    this.closeMenu();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {

    const header = this.document.querySelector('.header');

    const headerHeight = header
      ? header.getBoundingClientRect().height
      : 80;

    const activationPoint = headerHeight + 30;

    let currentSection = 'home';

    for (const section of this.sections) {

      const element = this.document.getElementById(section);

      if (!element) {
        continue;
      }

      const rect = element.getBoundingClientRect();

      if (rect.top <= activationPoint) {
        currentSection = section;
      } else {
        break;
      }
    }

    this.activeSection = currentSection;
  }
}
