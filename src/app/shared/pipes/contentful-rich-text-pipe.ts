
import { Pipe, PipeTransform } from '@angular/core';
import { documentToHtmlString } from '@contentful/rich-text-html-renderer';
import { BLOCKS, type Document } from '@contentful/rich-text-types';

@Pipe({
  name: 'contentfulRichText',
  standalone: true,
})
export class ContentfulRichTextPipe implements PipeTransform {
  public transform(value: Document | null | undefined): string {
    if (!value) {
      return '';
    }

    return documentToHtmlString(value, {
      renderNode: {
        [BLOCKS.TABLE]: (node, next) =>
          `<div class="blog-table-wrapper" role="region" aria-label="Scrollable table" tabindex="0">
            <table>
              <tbody>${next(node.content)}</tbody>
            </table>
          </div>`,
      },
    });
  }
}
