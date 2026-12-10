import { Component, inject } from '@angular/core';
import { Seo } from '../../services/seo/seo';
import { VALUES } from '../../data/constants/about.constant';
import { ABOUT_SCHEMA, SITE_URL } from '../../data/seo/structured-data';
import { MOTION } from '../../directives/motion';

@Component({
  selector: 'app-about',
  imports: [MOTION],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  public readonly values = VALUES;
  private readonly seoService = inject(Seo);

  constructor() {
    this.seoService.updatePageSeo({
      title: 'About Sky Limit Cleaning Services | Ghanaian-Owned',
      description:
        'Meet Sky Limit Cleaning Services, a Ghanaian-owned company founded by Robert Akansah. Our story, mission and values: No Limits, Just Spotless Results.',
      url: `${SITE_URL}/about`,
      image: `${SITE_URL}/assets/images/about-og-image.jpeg`,
      type: 'website',
      structuredData: ABOUT_SCHEMA,
    });
  }
}
