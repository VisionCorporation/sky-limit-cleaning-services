import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Seo } from '../../services/seo/seo';
import { FAQS, HOME_CLEANING_PRICES } from '../../data/constants/pricing-and-booking.constants';
import { PRICING_AND_BOOKING_SCHEMA, SITE_URL } from '../../data/seo/structured-data';
import { MOTION } from '../../directives/motion';

@Component({
  selector: 'app-pricing-and-booking',
  imports: [ReactiveFormsModule, MOTION],
  templateUrl: './pricing-and-booking.html',
  styleUrl: './pricing-and-booking.css',
})
export class PricingAndBooking {
  public readonly faqs = FAQS;
  public readonly openFaqIndex = signal<number | null>(0);

  public readonly homeCleaningPrices = HOME_CLEANING_PRICES;
  private readonly seoService = inject(Seo);

  private readonly fb = inject(FormBuilder);
  private readonly whatsappNumber = '233548093344';

  public readonly services = [
    'House Cleaning',
    'Office Cleaning',
    'Move-In / Move-Out Cleaning',
    'Post-Construction Cleaning',
    'Before & After Event Cleaning',
    'Carpet Cleaning',
    'Laundry (Wash, Dry & Iron)',
    'Cleaning Equipment Rental'
  ];

  public readonly propertySizes = [
    'Single room',
    'Chamber and hall',
    '2 bedroom',
    '3 bedroom',
    '4 bedroom',
    '5 bedroom',
    'Full house',
    'Not sure'
  ];

  public readonly bookingForm = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    phoneNumber: ['', [
      Validators.required,
      Validators.pattern(/^[+]?[\d\s()-]{7,20}$/)
    ]],
    service: ['House Cleaning', Validators.required],
    propertySize: ['3 bedroom', Validators.required],
    location: ['', Validators.required],
    preferredDateTime: [''],
    details: ['']
  });

  constructor() {
    this.seoService.updatePageSeo({
      title: 'Cleaning Prices & Book Online in Accra | Sky Limit',
      description:
        'See Sky Limit\'s cleaning prices from GH₵1,000, then send your booking straight to WhatsApp. Transparent, negotiable quotes for homes and offices in Accra.',
      url: `${SITE_URL}/pricing-and-booking`,
      image: `${SITE_URL}/assets/images/pricing-and-booking-og-image.jpeg`,
      type: 'website',
      structuredData: PRICING_AND_BOOKING_SCHEMA,
    });
  }


  get preview() {
    return this.bookingForm.getRawValue();
  }

  get formattedDateTime(): string {
    const value = this.preview.preferredDateTime;

    if (!value) {
      return 'Not specified';
    }

    const date = new Date(value);

    return new Intl.DateTimeFormat('en-GH', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }).format(date);
  }

  get formattedPhoneNumber(): string {
    return this.preview.phoneNumber?.trim() || 'Not provided';
  }

  get formattedDetails(): string {
    return this.preview.details?.trim() || 'None provided';
  }

  get whatsappMessage(): string {
    const booking = this.preview;

    return [
      '*NEW BOOKING REQUEST - Sky Limit Cleaning Services*',
      '',
      `*Name:* ${booking.fullName || 'Not provided'}`,
      `*Phone:* ${booking.phoneNumber || 'Not provided'}`,
      `*Service:* ${booking.service}`,
      `*Property size:* ${booking.propertySize}`,
      `*Location:* ${booking.location || 'Not provided'}`,
      `*Preferred date/time:* ${this.formattedDateTime}`,
      `*Details:* ${this.formattedDetails}`
    ].join('\n');
  }

  get isInvalid(): boolean {
    return this.bookingForm.invalid && this.bookingForm.touched;
  }

  public sendToWhatsApp(): void {
    if (this.bookingForm.invalid) {
      this.bookingForm.markAllAsTouched();
      return;
    }

    if (!/^\d{7,15}$/.test(this.whatsappNumber)) {
      console.error('Please configure a valid WhatsApp phone number.');
      return;
    }

    const url = `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(this.whatsappMessage)}`;

    window.open(url, '_blank', 'noopener,noreferrer');

    this.bookingForm.reset({
      service: 'House Cleaning',
      propertySize: '3 bedroom'
    });

  }

  getFieldError(fieldName: string): string {
    const control = this.bookingForm.get(fieldName);

    if (!control || !control.touched || !control.errors) {
      return '';
    }

    if (control.hasError('required')) {
      return 'This field is required.';
    }

    if (control.hasError('minlength')) {
      return 'Please enter at least 2 characters.';
    }

    if (control.hasError('pattern')) {
      return 'Please enter a valid phone number.';
    }

    return 'Please check this field.';
  }

  public toggleFaq(index: number): void {
    this.openFaqIndex.update(current =>
      current === index ? null : index
    );
  }
}
