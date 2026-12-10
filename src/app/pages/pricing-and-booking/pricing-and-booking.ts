import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Seo } from '../../services/seo/seo';
import { FAQS, HOME_CLEANING_PRICES, SERVICE_DETAILS, SERVICE_SLUG_MAP, ServiceName } from '../../data/constants/pricing-and-booking.constants';
import { PRICING_AND_BOOKING_SCHEMA, SITE_URL } from '../../data/seo/structured-data';
import { MOTION } from '../../directives/motion';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-pricing-and-booking',
  imports: [ReactiveFormsModule, RouterLink, MOTION],
  templateUrl: './pricing-and-booking.html',
  styleUrl: './pricing-and-booking.css',
})
export class PricingAndBooking {
  public readonly faqs = FAQS;
  public readonly openFaqIndex = signal<number | null>(0);
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);
  public readonly bookingForm = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    phoneNumber: ['', [
      Validators.required,
      Validators.pattern(/^[+]?[\d\s()-]{7,20}$/)
    ]],
    service: ['House Cleaning', Validators.required],
    serviceDetails: ['', Validators.required],
    location: ['', Validators.required],
    preferredDateTime: [''],
    details: ['']
  });
  public readonly services = Object.keys(SERVICE_DETAILS) as ServiceName[];
  public readonly selectedService = toSignal(
    this.bookingForm.controls.service.valueChanges,
    { initialValue: 'House Cleaning' }
  );

  public readonly serviceDetailConfig = computed(() => {
    const service = this.selectedService() as ServiceName;

    return SERVICE_DETAILS[service] ?? SERVICE_DETAILS['House Cleaning'];
  });
  public readonly homeCleaningPrices = HOME_CLEANING_PRICES;
  private readonly seoService = inject(Seo);
  private readonly whatsappNumber = '233548093344';
  private readonly serviceSlugMap = SERVICE_SLUG_MAP

  constructor() {
    this.bookingForm.controls.service.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe(() => {
        this.bookingForm.controls.serviceDetails.reset('');
      });

    this.seoService.updatePageSeo({
      title: 'Cleaning Prices & Book Online in Accra | Sky Limit',
      description:
        'See Sky Limit\'s cleaning prices from GH₵1,000, then send your booking straight to WhatsApp. Transparent, negotiable quotes for homes and offices in Accra.',
      url: `${SITE_URL}/pricing-and-booking`,
      image: `${SITE_URL}/assets/images/pricing-and-booking-og-image.jpeg`,
      type: 'website',
      structuredData: PRICING_AND_BOOKING_SCHEMA,
    });

    this.route.queryParamMap
      .pipe(takeUntilDestroyed())
      .subscribe(params => {
        const slug = params.get('service');

        if (!slug) {
          return;
        }

        const selectedService = this.serviceSlugMap[slug];

        if (selectedService) {
          this.bookingForm.controls.service.setValue(selectedService);
        }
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
      `*${this.serviceDetailConfig().label}:* ${booking.serviceDetails}`,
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
      serviceDetails: '',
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
