import { Component, computed, inject, signal } from '@angular/core';
import { Seo } from '../../services/seo/seo';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-blog',
  imports: [RouterLink],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {
  private readonly seoService = inject(Seo);
  public readonly searchTerm = signal('');
  public readonly selectedCategory = signal<string>('All');
  public readonly categories = [
    'All',
    'Home',
    'Office',
    'Moving',
    'Laundry',
    'Carpets',
  ]

  public readonly blogPosts = [
    {
      id: 'home-cleaning-preparation',
      category: 'Home',
      date: 'Nov 20, 2026',
      title: 'How to Prepare Your Home for a Professional Clean',
      excerpt: 'Simple 10-minute steps to clear surfaces so our crew can focus on deep cleaning.',
      slug: 'prepare-your-home-for-professional-cleaning',
    },
    {
      id: 'move-out-cleaning-checklist',
      category: 'Moving',
      date: 'Nov 24, 2026',
      title: 'Move-Out Cleaning Checklist: Leave the Place Spotless',
      excerpt: 'A room-by-room guide to passing landlord inspections and getting your deposit back.',
      slug: 'move-out-cleaning-checklist',
    },
    {
      id: 'post-construction-cleaning',
      category: 'Home',
      date: 'Nov 12, 2026',
      title: 'What to Expect from Post-Construction Cleaning',
      excerpt: 'How we remove fine cement dust, paint splatters, and builder residue safely.',
      slug: 'post-construction-cleaning',
    },
    {
      id: 'carpet-cleaning-accra',
      category: 'Carpets',
      date: 'Nov 04, 2026',
      title: 'How Often Should You Clean Your Carpets? A Guide for Accra Homes',
      excerpt: 'Harmattan dust and humidity affect rugs faster than you think—here is the ideal schedule.',
      slug: 'carpet-cleaning-guide-accra',
    },
    {
      id: 'laundry-pickup-delivery',
      category: 'Laundry',
      date: 'Oct 28, 2026',
      title: 'Is Laundry Pickup Worth It? What You Actually Save',
      excerpt: 'Breaking down the weekend hours, water, and ironing effort you get back every week.',
      slug: 'laundry-pickup-worth-it',
    },
  ]


  constructor() {
    this.seoService.updatePageSeo({
      title: 'Cleaning Tips & Guides for Accra Homes | Sky Limit Blog',
      description: 'Practical cleaning guides from professionals: move-out checklists, carpet care, post-construction cleanup and laundry tips for homes and offices in Ghana.',
      url: 'https://skylimitcleaningservice.com/blog',
      image: 'https://skylimitcleaningservice.com/assets/images/blog-og-image.jpeg',
    });
  }

  public readonly filteredPosts = computed(() => {
    const category = this.selectedCategory();
    const search = this.searchTerm().trim().toLowerCase();

    return this.blogPosts.filter(post => {
      const matchesCategory =
        category === 'All' || post.category === category;

      const matchesSearch =
        post.title.toLowerCase().includes(search) ||
        post.excerpt.toLowerCase().includes(search) ||
        post.category.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  });

  public selectCategory(
    category: string,
    button: HTMLButtonElement,
    tabContainer: HTMLDivElement
  ): void {
    this.selectedCategory.set(category);

    if (typeof window === 'undefined' || window.innerWidth >= 768) {
      return;
    }

    const containerRect = tabContainer.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();

    const scrollLeft =
      tabContainer.scrollLeft +
      buttonRect.left -
      containerRect.left -
      (containerRect.width - buttonRect.width) / 2;

    tabContainer.scrollTo({
      left: scrollLeft,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  }

  public clearFilters(): void {
    this.selectedCategory.set('All');
    this.searchTerm.set('');
  }

  public onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }
}
