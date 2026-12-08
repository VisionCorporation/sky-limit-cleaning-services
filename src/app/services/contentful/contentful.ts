
import { isPlatformBrowser, isPlatformServer } from '@angular/common';
import {
  inject,
  Injectable,
  PendingTasks,
  PLATFORM_ID,
  makeStateKey,
  TransferState,
} from '@angular/core';
import { createClient, type EntryCollection } from 'contentful';
import { from, Observable, of } from 'rxjs';

import { BlogPostSkeleton } from '../../interfaces/blog-post.interface';
import { environment } from '../../../environments/environment';

type BlogPostResponse = EntryCollection<
  BlogPostSkeleton,
  undefined,
  string
>;

@Injectable({
  providedIn: 'root',
})
export class Contentful {
  private readonly pendingTasks = inject(PendingTasks);
  private readonly transferState = inject(TransferState);
  private readonly platformId = inject(PLATFORM_ID);

  private readonly client = createClient({
    space: environment.contentful.spaceId,
    accessToken: environment.contentful.accessToken,
  });

  public getAllPosts(): Observable<BlogPostResponse> {
    return this.getEntriesWithTransferState(
      'contentful-blog-posts',
      () =>
        this.client.getEntries<BlogPostSkeleton>({
          content_type: 'blogPost',
          include: 2,
          order: ['-fields.publishedDate'],
        }),
    );
  }

  public getPostBySlug(slug: string): Observable<BlogPostResponse> {
    return this.getEntriesWithTransferState(
      `contentful-blog-post-${slug}`,
      () =>
        this.client.getEntries<BlogPostSkeleton>({
          content_type: 'blogPost',
          'fields.slug': slug,
          limit: 1,
          include: 2,
        }),
    );
  }

  private getEntriesWithTransferState(
    stateKey: string,
    request: () => Promise<BlogPostResponse>,
  ): Observable<BlogPostResponse> {
    const key = makeStateKey<BlogPostResponse>(stateKey);

    if (
      isPlatformBrowser(this.platformId) &&
      this.transferState.hasKey(key)
    ) {
      const response = this.transferState.get(
        key,
        null as unknown as BlogPostResponse,
      );

      this.transferState.remove(key);

      return of(response);
    }

    const removePendingTask = isPlatformServer(this.platformId)
      ? this.pendingTasks.add()
      : () => { };

    return from(
      Promise.resolve()
        .then(request)
        .then(response => {
          if (isPlatformServer(this.platformId)) {
            this.transferState.set(key, response);
          }

          return response;
        })
        .finally(removePendingTask),
    );
  }
}
