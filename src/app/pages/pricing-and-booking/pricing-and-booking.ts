import { Component, inject } from '@angular/core';
import { Seo } from '../../services/seo/seo';
import { HOME_CLEANING_PRICES } from '../../data/constants/pricing-and-booking.constants';

@Component({
  selector: 'app-pricing-and-booking',
  imports: [],
  templateUrl: './pricing-and-booking.html',
  styleUrl: './pricing-and-booking.css',
})
export class PricingAndBooking {
  public readonly homeCleaningPrices = HOME_CLEANING_PRICES;
  private readonly seoService = inject(Seo);

  constructor() {
    this.seoService.updatePageSeo({
      title: 'Cleaning Prices & Book Online in Accra | Sky Limit',
      description: 'See Sky Limit\'s cleaning prices from GH₵1,000, then send your booking straight to WhatsApp.Transparent, negotiable quotes for homes and offices in Accra.',
      url: 'https://skylimitcleaningservice.com/pricing-and-booking',
      image: 'https://skylimitcleaningservice.com/assets/images/pricing-og-image.jpeg',
    });
  }
}
