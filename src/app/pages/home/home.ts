import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LAUNDRY_PROCESS, REASONS, REVIEWS, SERVICES } from '../../data/constants/home.constants';
import { Seo } from '../../services/seo/seo';
import { HOMEPAGE_SCHEMA, SITE_URL } from '../../data/seo/structured-data';
import { MOTION } from '../../directives/motion';

@Component({
  selector: 'app-home',
  imports: [RouterLink, MOTION],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  public readonly services = SERVICES;
  public readonly laundryProcess = LAUNDRY_PROCESS;
  public readonly reasons = REASONS;
  public readonly reviews = REVIEWS;
  private readonly seoService = inject(Seo);

  constructor() {
    this.seoService.updatePageSeo({
      title: 'Sky Limit Cleaning Services | Home & Office Cleaning in Accra',
      description:
        'Reliable house, office and post-construction cleaning in Accra, plus laundry pickup and delivery. Rooms from GH₵1,000. Book on WhatsApp for a fast quote.',
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/assets/images/homepage-og-image.jpeg`,
      type: 'website',
      structuredData: HOMEPAGE_SCHEMA,
    });
  }
}
