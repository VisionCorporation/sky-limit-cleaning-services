import { Component, inject } from '@angular/core';
import { Seo } from '../../services/seo/seo';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  private readonly seoService = inject(Seo);

  constructor() {
    this.seoService.updatePageSeo({
      title: 'Cleaning & Laundry Services in Accra | Sky Limit',
      description: 'Home, office, move-in/move-out, post-construction, event and carpet cleaning, plus laundry with pickup and delivery and equipment rental in Accra.',
      url: 'https://skylimitcleaningservice.com/services',
      image: 'https://skylimitcleaningservice.com/assets/images/services-og-image.jpeg',
    });
  }
}
