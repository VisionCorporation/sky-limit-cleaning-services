import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { HEADER_NAVIGATION_LINKS } from '../../../data/constants/header.constants';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive,],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  public readonly navigationLinks = HEADER_NAVIGATION_LINKS;
  public isMobileMenuOpen = false;
}
