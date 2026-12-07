import { Component, inject } from '@angular/core';
import { Seo } from '../../services/seo/seo';

@Component({
  selector: 'app-blog',
  imports: [],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {
  private readonly seoService = inject(Seo);

  constructor() {
    this.seoService.updatePageSeo({
      title: 'Cleaning Tips & Guides for Accra Homes | Sky Limit Blog',
      description: 'Practical cleaning guides from professionals: move-out checklists, carpet care, post-construction cleanup and laundry tips for homes and offices in Ghana.',
      url: 'https://skylimitcleaningservice.com/blog',
      image: 'https://skylimitcleaningservice.com/assets/images/blog-og-image.jpeg',
    });
  }
}
