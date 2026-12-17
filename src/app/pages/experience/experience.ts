
import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.html',
  styleUrl: './experience.scss'
})
export class Experience {

  experiences = [
    {
      number: '01',
      period: '20+ YEARS',
      title: 'International Textile Imports',
      company: 'International Business',
      location: 'China | Türkiye | Dubai',
      description:
        'Over two decades of experience in textile imports, international sourcing and supplier relationships. Developed strong connections with textile manufacturers and suppliers across international markets.',
      highlights: [
        'International textile sourcing',
        'Import and supplier coordination',
        'Textile distribution in Ethiopia',
        'Business agency relationships'
      ]
    },
    {
      number: '02',
      period: '7 YEARS',
      title: 'Managing Director',
      company: 'Uptodate Trading FZE',
      location: 'Dubai, United Arab Emirates',
      description:
        'Leading business activities at Uptodate Trading FZE, with a focus on international textile trading, supplier relationships and business development.',
      highlights: [
        'International trading operations',
        'Textile import business',
        'Supplier relationships',
        'Business development'
      ]
    },
    {
      number: '03',
      period: 'SINCE 2012',
      title: 'Plastic Manufacturing',
      company: 'WAG Plastic Factory',
      location: 'Addis Ababa, Ethiopia',
      description:
        'Business involvement in WAG Plastic Factory, with manufacturing operations established in 2012. Contributing to business operations and manufacturing activities.',
      highlights: [
        'Plastic manufacturing',
        'Factory business operations',
        'Team and workforce management',
        'Long-term business development'
      ]
    },
    {
      number: '04',
      period: 'ETHIOPIA',
      title: 'Textile Distribution & Agency',
      company: 'Dawit Abreha',
      location: 'Ethiopia',
      description:
        'Developing textile distribution and agency business activities in Ethiopia, working with major textile factories and international sourcing partners.',
      highlights: [
        'Textile distribution',
        'Factory representation',
        'Import business operations',
        'International supplier connections'
      ]
    }
  ];

}
