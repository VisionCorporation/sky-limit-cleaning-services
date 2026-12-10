
import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, finalize, map, of, startWith, Subject, switchMap, tap } from 'rxjs';
import { Seo } from '../../services/seo/seo';
import { Contentful } from '../../services/contentful/contentful';
import { BLOG_SCHEMA, SITE_URL } from '../../data/seo/structured-data';
import { MOTION } from '../../directives/motion';

@Component({
  selector: 'app-blog',
  imports: [RouterLink, DatePipe, MOTION],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {
  private readonly seoService = inject(Seo);
  private readonly contentfulService = inject(Contentful);
  private readonly reloadPosts$ = new Subject<void>();
  public readonly isLoading = signal(true);
  public readonly hasError = signal(false);
  public readonly searchTerm = signal('');
  public readonly selectedCategory = signal('All');

  public readonly blogPosts = toSignal(
    this.reloadPosts$.pipe(
      startWith(undefined),

      tap(() => {
        this.isLoading.set(true);
        this.hasError.set(false);
      }),

      switchMap(() =>
        this.contentfulService.getAllPosts().pipe(
          map(response => response.items),

          catchError(() => {
            this.hasError.set(true);
            return of([]);
          }),

          finalize(() => {
            this.isLoading.set(false);
          })
        )
      )
    ),
    { initialValue: [] }
  );

  public retryPosts(): void {
    this.reloadPosts$.next();
  }

  public readonly categories = computed(() => {
    const categoryNames = this.blogPosts()
      .filter(post => !post.fields.featured)
      .map(post => this.getCategoryName(post.fields.category))
      .filter((name): name is string => !!name);

    return ['All', ...new Set(categoryNames)];
  });

  public readonly featuredPost = computed(() =>
    this.blogPosts().find(post => post.fields.featured)
  );

  public readonly filteredPosts = computed(() => {
    const category = this.selectedCategory().toLowerCase();
    const search = this.searchTerm().trim().toLowerCase();

    return this.blogPosts().filter(post => {
      const fields = post.fields;

      if (fields.featured) {
        return false;
      }

      const postCategory = this.getCategoryName(fields.category) ?? '';

      const matchesCategory =
        category === 'all' ||
        postCategory.toLowerCase() === category;

      const matchesSearch =
        !search ||
        fields.title.toLowerCase().includes(search) ||
        (fields.excerpt ?? '').toLowerCase().includes(search) ||
        postCategory.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  });

  constructor() {
    this.seoService.updatePageSeo({
      title: 'Cleaning Tips & Guides for Accra Homes | Sky Limit Blog',
      description:
        'Practical cleaning guides from professionals: move-out checklists, carpet care, post-construction cleanup and laundry tips for homes and offices in Ghana.',
      url: `${SITE_URL}/blog`,
      image: `${SITE_URL}/assets/images/blog-og-image.jpeg`,
      type: 'website',
      structuredData: BLOG_SCHEMA,
    });
  }

  public getCategoryName(category: unknown): string | undefined {
    if (
      !category ||
      typeof category !== 'object' ||
      !('fields' in category)
    ) {
      return undefined;
    }

    const fields = category.fields;

    if (
      !fields ||
      typeof fields !== 'object' ||
      !('name' in fields) ||
      typeof fields.name !== 'string'
    ) {
      return undefined;
    }

    return fields.name;
  }

  public getImageUrl(asset: unknown): string | null {
    if (
      !asset ||
      typeof asset !== 'object' ||
      !('fields' in asset)
    ) {
      return null;
    }

    const fields = asset.fields;

    if (
      !fields ||
      typeof fields !== 'object' ||
      !('file' in fields)
    ) {
      return null;
    }

    const file = fields.file;

    if (
      !file ||
      typeof file !== 'object' ||
      !('url' in file) ||
      typeof file.url !== 'string'
    ) {
      return null;
    }

    const url = file.url;

    return url.startsWith('//') ? `https:${url}` : url;
  }

  public getImageTitle(asset: unknown): string | undefined {
    if (
      !asset ||
      typeof asset !== 'object' ||
      !('fields' in asset)
    ) {
      return undefined;
    }

    const fields = asset.fields;

    if (
      !fields ||
      typeof fields !== 'object' ||
      !('title' in fields) ||
      typeof fields.title !== 'string'
    ) {
      return undefined;
    }

    return fields.title;
  }

  public selectCategory(
    category: string,
    button?: HTMLButtonElement,
    tabContainer?: HTMLDivElement
  ): void {
    this.selectedCategory.set(category);

    if (
      typeof window === 'undefined' ||
      window.innerWidth >= 768 ||
      !button ||
      !tabContainer
    ) {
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
