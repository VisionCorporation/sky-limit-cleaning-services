import { Component, inject } from '@angular/core';
import { Seo } from '../../services/seo/seo';
import { VALUES } from '../../data/constants/about.constant';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  public readonly values = VALUES;
  private readonly seoService = inject(Seo);

  constructor() {
    this.seoService.updatePageSeo({
      title: 'About Sky Limit Cleaning Services | Ghanaian-Owned',
      description: 'Meet Sky Limit Cleaning Services, a Ghanaian-owned company founded by Robert Akansah. Our story, mission and values: No Limits, Just Spotless Results.',
      url: 'https://www.skylimitcleaningservicegh.com/about',
      image: 'https://www.skylimitcleaningservicegh.com/assets/images/about-og-image.jpeg',
    });
  }
}
