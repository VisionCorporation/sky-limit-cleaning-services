
import { DatePipe } from '@angular/common';
import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import type { Entry } from 'contentful';
import {
  catchError,
  combineLatest,
  forkJoin,
  map,
  of,
  startWith,
  Subject,
  switchMap,
} from 'rxjs';

import { Contentful } from '../../services/contentful/contentful';
import { BlogPostSkeleton } from '../../interfaces/blog-post.interface';
import { ContentfulRichTextPipe } from '../../shared/pipes/contentful-rich-text-pipe';
import { Seo } from '../../services/seo/seo';
import { createBlogArticleSchema, SITE_URL } from '../../data/seo/structured-data';
import { MOTION } from '../../directives/motion';

type BlogPostEntry = Entry<BlogPostSkeleton, undefined, string>;

type BlogPostState =
  | { status: 'loading' }
  | {
    status: 'success';
    post: BlogPostEntry;
  }
  | { status: 'not-found' }
  | { status: 'error' };

@Component({
  selector: 'app-blog-post',
  imports: [RouterLink, DatePipe, ContentfulRichTextPipe, MOTION],
  templateUrl: './blog-post.html',
  styleUrl: './blog-post.css',
})
export class BlogPost {
  private readonly route = inject(ActivatedRoute);
  private readonly contentfulService = inject(Contentful);
  private readonly seoService = inject(Seo);
  private readonly retry$ = new Subject<void>();

  public readonly pageState = toSignal(
    combineLatest([
      this.route.paramMap,
      this.retry$.pipe(startWith(undefined)),
    ]).pipe(
      switchMap(([params]) => {
        const slug = params.get('slug');

        if (!slug) {
          return of<BlogPostState>({ status: 'not-found' });
        }

        return this.contentfulService.getPostBySlug(slug).pipe(
          map((response): BlogPostState => {
            const post = response.items[0];

            return post
              ? { status: 'success', post }
              : { status: 'not-found' };
          }),
          catchError(() => of<BlogPostState>({ status: 'error' })),
          startWith<BlogPostState>({ status: 'loading' }),
        );
      }),
    ),
    { initialValue: { status: 'loading' } as BlogPostState },
  );

  public readonly post = computed(() => {
    const state = this.pageState();
    return state.status === 'success' ? state.post : undefined;
  });

  public readonly readingTime = computed(() => {
    const content = this.post()?.fields.content;

    if (!content) {
      return 1;
    }

    const words = this.extractText(content).trim().split(/\s+/).filter(Boolean);

    return Math.max(1, Math.ceil(words.length / 200));
  });

  constructor() {
    effect(() => {
      const article = this.post();

      if (!article) {
        return;
      }

      const slug = article.fields.slug;

      if (!slug) {
        return;
      }

      const description =
        article.fields.seoDescription ??
        article.fields.excerpt ??
        'Cleaning tips and practical guides from Sky Limit Cleaning Services.';

      const image = this.getImageUrl(article.fields.featuredImage);

      const schema = createBlogArticleSchema({
        title: article.fields.title,
        slug,
        description,
        image,
        publishedDate: article.fields.publishedDate ?? null,
        authorName:
          this.getAuthorName(article.fields.author) ??
          'Sky Limit Cleaning Team',
      });

      this.seoService.updatePageSeo({
        title:
          article.fields.seoTitle ??
          `${article.fields.title} | Sky Limit Cleaning Services`,
        description,
        url: `${SITE_URL}/blog/${encodeURIComponent(slug)}`,
        image: image ?? undefined,
        type: 'article',
        structuredData: schema,
      });
    });
  }

  public retryPosts(): void {
    this.retry$.next();
  }

  public getCategoryName(category: unknown): string | undefined {
    if (!category || typeof category !== 'object' || !('fields' in category)) {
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

  public getAuthorName(author: unknown): string | undefined {
    if (!author || typeof author !== 'object' || !('fields' in author)) {
      return undefined;
    }

    const fields = author.fields;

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

  public getAuthorImageUrl(author: unknown): string | null {
    if (
      !author ||
      typeof author !== 'object' ||
      !('fields' in author)
    ) {
      return null;
    }

    const fields = author.fields;

    if (
      !fields ||
      typeof fields !== 'object' ||
      !('profileImage' in fields)
    ) {
      return null;
    }

    return this.getImageUrl(fields.profileImage);
  }

  public getAuthorBio(author: unknown): string | undefined {
    if (!author || typeof author !== 'object' || !('fields' in author)) {
      return undefined;
    }

    const fields = author.fields;

    if (
      !fields ||
      typeof fields !== 'object' ||
      !('bio' in fields) ||
      typeof fields.bio !== 'string'
    ) {
      return undefined;
    }

    return fields.bio;
  }

  public getImageUrl(asset: unknown): string | null {
    if (!asset || typeof asset !== 'object' || !('fields' in asset)) {
      return null;
    }

    const fields = asset.fields;

    if (!fields || typeof fields !== 'object' || !('file' in fields)) {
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

    return file.url.startsWith('//') ? `https:${file.url}` : file.url;
  }

  public getImageTitle(asset: unknown): string | undefined {
    if (!asset || typeof asset !== 'object' || !('fields' in asset)) {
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

  public getPostExcerpt(post: BlogPostEntry): string {
    return post.fields.excerpt ?? '';
  }

  private extractText(node: unknown): string {
    if (Array.isArray(node)) {
      return node.map(item => this.extractText(item)).join(' ');
    }

    if (!node || typeof node !== 'object') {
      return '';
    }

    const record = node as Record<string, unknown>;

    if (typeof record['value'] === 'string') {
      return record['value'];
    }

    return Array.isArray(record['content'])
      ? this.extractText(record['content'])
      : '';
  }

  public getWhatsAppShareUrl(title: string, slug?: string): string {
    const articleUrl = `https://www.skylimitcleaningservices.com/blog/${slug ?? ''}`;
    const message = `${title} ${articleUrl}`;

    return `https://wa.me/?text=${encodeURIComponent(message)}`;
  }
}
