import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FOOTER_CONTACT_INFO, FOOTER_LINKS, FOOTER_SERVICES, FOOTER_SOCIAL_LINKS } from '../../../data/constants/footer.constants';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  public readonly currentYear: number = new Date().getFullYear();
  public readonly footerLinks = FOOTER_LINKS;
  public readonly footerServices = FOOTER_SERVICES;
  public readonly footerSocialLinks = FOOTER_SOCIAL_LINKS;
  public readonly footerContactInfo = FOOTER_CONTACT_INFO;
}
