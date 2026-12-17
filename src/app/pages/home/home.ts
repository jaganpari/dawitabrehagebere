
import {
  Component,
  AfterViewInit,
  OnDestroy,
  ElementRef
} from '@angular/core';

import { About } from '../about/about';
import { Experience } from '../experience/experience';
import { Businesses } from '../businesses/businesses';
import { GlobalOperations } from '../global-operations/global-operations';
import { Contact } from '../contact/contact';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    About,
    Experience,
    Businesses,
    GlobalOperations,
    Contact
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements AfterViewInit, OnDestroy {

  statistics = [
    { number: '20+', label: 'Years of Textile Experience' },
    { number: '7+', label: 'Years in Dubai Trading' },
    { number: '55', label: 'Employees in Ethiopia' },
    { number: '2012', label: 'WAG Factory Established' }
  ];

  private observer?: IntersectionObserver;

  constructor(private elementRef: ElementRef) {}

  ngAfterViewInit(): void {

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const elements =
      this.elementRef.nativeElement.querySelectorAll('.reveal');

    this.observer = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add('is-visible');

            this.observer?.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    elements.forEach((element: Element) => {
      this.observer?.observe(element);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
