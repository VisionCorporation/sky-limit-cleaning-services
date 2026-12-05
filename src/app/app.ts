import { Component, signal } from '@angular/core';
import { Footer } from './shared/components/footer/footer';
import { Header } from './shared/components/header/header';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Header, Footer, RouterLink, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('sky-limit-cleaning-services');
}
