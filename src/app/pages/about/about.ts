import { Component, inject } from '@angular/core';
import { Seo } from '../../services/seo/seo';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  private readonly seoService = inject(Seo);

  constructor() {
    this.seoService.updatePageSeo({
      title: 'About Sky Limit Cleaning Service | Ghanaian-Owned',
      description: 'Meet Sky Limit Cleaning Service, a Ghanaian-owned company founded by Robert Akansah. Our story, mission and values: No Limits, Just Spotless Results.',
      url: 'https://skylimitcleaningservice.com/about',
      image: 'https://skylimitcleaningservice.com/assets/images/about-og-image.jpeg',
    });
  }
}
