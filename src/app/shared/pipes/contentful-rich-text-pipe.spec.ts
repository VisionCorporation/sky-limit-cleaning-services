import { ContentfulRichTextPipe } from './contentful-rich-text-pipe';

describe('ContentfulRichTextPipe', () => {
  it('create an instance', () => {
    const pipe = new ContentfulRichTextPipe();
    expect(pipe).toBeTruthy();
  });
});
