import { Pipe, PipeTransform } from '@angular/core';
import { documentToHtmlString } from '@contentful/rich-text-html-renderer';
import type { Document } from '@contentful/rich-text-types';

@Pipe({
  name: 'contentfulRichText',
  standalone: true,
})
export class ContentfulRichTextPipe implements PipeTransform {
  public transform(value: Document | null | undefined): string {
    return value ? documentToHtmlString(value) : '';
  }
}
