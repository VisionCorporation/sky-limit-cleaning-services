import { inject, Injectable, PendingTasks } from '@angular/core';
import { createClient } from 'contentful';
import { from } from 'rxjs';
import { BlogPostSkeleton } from '../../interfaces/blog-post.interface';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Contentful {
  private readonly pendingTasks = inject(PendingTasks);

  private readonly client = createClient({
    space: environment.contentful.spaceId,
    accessToken: environment.contentful.accessToken,
  });

  public getAllPosts() {
    const removePendingTask = this.pendingTasks.add();

    return from(
      this.client
        .getEntries<BlogPostSkeleton>({
          content_type: 'blogPost',
          include: 2,
          order: ['-fields.publishedDate'],
        })
        .finally(removePendingTask),
    );
  }


  public getPostBySlug(slug: string) {
    const removePendingTask = this.pendingTasks.add();

    return from(
      this.client.getEntries<BlogPostSkeleton>({
          content_type: 'blogPost',
          'fields.slug': slug,
          limit: 1,
          include: 2,
        }).finally(removePendingTask),
    );
  }
}
