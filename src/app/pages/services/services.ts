import { Component, inject } from '@angular/core';
import { Seo } from '../../services/seo/seo';
import { LAUNDRY_STEPS, SERVICES } from '../../data/constants/services.constant';
import { RouterLink } from '@angular/router';
import { SERVICES_SCHEMA, SITE_URL } from '../../data/seo/structured-data';
import { MOTION } from '../../directives/motion';

@Component({
  selector: 'app-services',
  imports: [RouterLink, MOTION],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  public readonly services = SERVICES;
  public readonly laundrySteps = LAUNDRY_STEPS;
  private readonly seoService = inject(Seo);

  constructor() {
    this.seoService.updatePageSeo({
      title: 'Cleaning & Laundry Services in Accra | Sky Limit',
      description:
        'Home, office, move-in/move-out, post-construction, event and carpet cleaning, plus laundry with pickup and delivery and equipment rental in Accra.',
      url: `${SITE_URL}/services`,
      image: `${SITE_URL}/assets/images/services-og-image.jpeg`,
      type: 'website',
      structuredData: SERVICES_SCHEMA,
    });
  }
}
