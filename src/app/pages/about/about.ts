
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {

  profile = [
    { label: 'Full Name', value: 'Dawit Abreha Gebere' },
    { label: 'Designation', value: 'Managing Director' },
    { label: 'Company', value: 'Uptodate Trading FZE' },
    { label: 'Nationality', value: 'Ethiopian' },
    { label: 'Business Sectors', value: 'Textiles & Plastics' },
    { label: 'Business Location', value: 'Dubai, UAE' }
  ];

  expertise = [
    'International Textile Imports',
    'Textile Distribution & Agency',
    'International Trading',
    'Plastic Manufacturing',
    'Business Development',
    'Supplier Relationships'
  ];

}
