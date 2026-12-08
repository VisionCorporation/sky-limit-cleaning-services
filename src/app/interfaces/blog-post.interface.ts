
import { EntryFieldTypes, EntrySkeletonType } from 'contentful';

export interface BlogPostSkeleton extends EntrySkeletonType {
    contentTypeId: 'blogPost';
    fields: {
        title: EntryFieldTypes.Symbol;
        slug?: EntryFieldTypes.Symbol;
        excerpt?: EntryFieldTypes.Text;
        featuredImage?: EntryFieldTypes.AssetLink;
        content?: EntryFieldTypes.RichText;
        category?: EntryFieldTypes.EntryLink<BlogCategorySkeleton>;
        publishedDate?: EntryFieldTypes.Date;
        featured?: EntryFieldTypes.Boolean;
        seoTitle?: EntryFieldTypes.Symbol;
        seoDescription?: EntryFieldTypes.Text;
        author?: EntryFieldTypes.EntryLink<BlogAuthorSkeleton>;
    };
}

export interface BlogCategorySkeleton extends EntrySkeletonType {
    contentTypeId: 'blogCategory';
    fields: {
        name: EntryFieldTypes.Symbol;
        slug: EntryFieldTypes.Symbol;
        description?: EntryFieldTypes.Text;
    };
}

export interface BlogAuthorSkeleton extends EntrySkeletonType {
    contentTypeId: 'blogAuthor';
    fields: {
        name: EntryFieldTypes.Symbol;
        profileImage?: EntryFieldTypes.AssetLink;
        bio?: EntryFieldTypes.Text;
    };
}
