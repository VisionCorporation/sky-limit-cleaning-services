/**
 * Sky Limit Cleaning Services — Structured Data
 *
 * Shared business and website schema is automatically included
 * in every page schema through withGlobalSchema().
 *
 * Canonical website:
 * https://www.skylimitcleaningservices.com
 */

export type SchemaNode = Record<string, unknown>;

export const SITE_URL = 'https://www.skylimitcleaningservices.com';

export const BUSINESS_ID = `${SITE_URL}/#localbusiness`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const FOUNDER_ID = `${SITE_URL}/about#founder`;

export const BUSINESS_LOGO =
    `${SITE_URL}/assets/icons/sky-limit-logo.svg`;

export const DEFAULT_IMAGE =
    `${SITE_URL}/assets/images/default-og-image.jpg`;

// -----------------------------------------------------------------------------
// Shared entities: included on every page
// -----------------------------------------------------------------------------

export const GLOBAL_SCHEMA_GRAPH: SchemaNode[] = [
    {
        '@type': ['Organization', 'LocalBusiness'],
        '@id': BUSINESS_ID,
        name: 'Sky Limit Cleaning Services',
        alternateName: 'Sky Limit Cleaning Services and Laundry Services',
        url: `${SITE_URL}/`,
        description:
            'Sky Limit Cleaning Services is a Ghanaian-owned cleaning company providing residential, commercial and laundry cleaning services in Accra and the Greater Accra Region.',
        slogan: 'No Limits, Just Spotless Results.',
        foundingDate: '2022',

        logo: {
            '@type': 'ImageObject',
            url: BUSINESS_LOGO,
        },

        image: DEFAULT_IMAGE,

        founder: {
            '@id': FOUNDER_ID,
        },

        telephone: '+233548093344',
        email: 'skylimitcleaningservice@gmail.com',

        priceRange: 'GH₵1,000–GH₵4,000+',
        currenciesAccepted: 'GHS',

        address: {
            '@type': 'PostalAddress',
            streetAddress: 'Amamorley Community Town',
            addressLocality: 'Accra',
            addressRegion: 'Greater Accra',
            addressCountry: 'GH',
        },

        areaServed: [
            {
                '@type': 'City',
                name: 'Accra',
            },
            {
                '@type': 'AdministrativeArea',
                name: 'Greater Accra Region',
            },
        ],

        openingHoursSpecification: [
            {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: [
                    'https://schema.org/Monday',
                    'https://schema.org/Tuesday',
                    'https://schema.org/Wednesday',
                    'https://schema.org/Thursday',
                    'https://schema.org/Friday',
                    'https://schema.org/Saturday',
                ],
                opens: '07:30',
                closes: '18:30',
            },
        ],

        contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'customer service',
            telephone: '+233548093344',
            email: 'skylimitcleaningservice@gmail.com',
            availableLanguage: ['English'],
            areaServed: 'GH',
        },

        sameAs: [
            'https://share.google/CfRb9YtMjZE4VA5bU',
            'https://web.facebook.com/skylimitcleaningservice',
            'https://www.instagram.com/skylimitcleanings',
            'https://www.tiktok.com/@skylimitcleanings',
        ],
    },

    {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: 'Sky Limit Cleaning Services',
        description:
            'Professional residential, commercial and laundry cleaning services in Accra, Ghana.',
        publisher: {
            '@id': BUSINESS_ID,
        },
        inLanguage: 'en-GH',
    },

    {
        '@type': 'Person',
        '@id': FOUNDER_ID,
        name: 'Robert Akansah',
        jobTitle: 'Founder',
        worksFor: {
            '@id': BUSINESS_ID,
        },
    },
];

// -----------------------------------------------------------------------------
// Helper: combine the shared graph with an individual page schema
// -----------------------------------------------------------------------------

export function withGlobalSchema(
    pageSchema: SchemaNode,
): SchemaNode {
    const existingGraph = pageSchema['@graph'];

    const pageNodes: SchemaNode[] = Array.isArray(existingGraph)
        ? existingGraph as SchemaNode[]
        : [
            Object.fromEntries(
                Object.entries(pageSchema).filter(
                    ([key]) => key !== '@context',
                ),
            ),
        ];

    return {
        '@context': 'https://schema.org',
        '@graph': [
            ...GLOBAL_SCHEMA_GRAPH,
            ...pageNodes,
        ],
    };
}

// -----------------------------------------------------------------------------
// Homepage schema
// -----------------------------------------------------------------------------

export const HOMEPAGE_SCHEMA = withGlobalSchema({
    '@type': 'WebPage',
    '@id': `${SITE_URL}/#webpage`,
    url: `${SITE_URL}/`,
    name: 'Sky Limit Cleaning Services | Professional Cleaning Services in Accra',
    description:
        'Get professional home, office and laundry cleaning services in Accra. Sky Limit Cleaning Services delivers spotless results you can trust.',
    isPartOf: {
        '@id': WEBSITE_ID,
    },
    about: {
        '@id': BUSINESS_ID,
    },
    primaryImageOfPage: {
        '@type': 'ImageObject',
        url: DEFAULT_IMAGE,
    },
    inLanguage: 'en-GH',
});

// -----------------------------------------------------------------------------
// Services page schema
// -----------------------------------------------------------------------------

const SERVICE_ITEMS: SchemaNode[] = [
    {
        '@type': 'Service',
        '@id': `${SITE_URL}/services#house-cleaning`,
        name: 'House Cleaning',
        description:
            'Professional house cleaning services to keep your living spaces clean, fresh and comfortable.',
        provider: { '@id': BUSINESS_ID },
        areaServed: 'Accra, Greater Accra Region, Ghana',
    },
    {
        '@type': 'Service',
        '@id': `${SITE_URL}/services#office-cleaning`,
        name: 'Office Cleaning',
        description:
            'Reliable office and commercial cleaning services for clean, organised and welcoming workspaces.',
        provider: { '@id': BUSINESS_ID },
        areaServed: 'Accra, Greater Accra Region, Ghana',
    },
    {
        '@type': 'Service',
        '@id': `${SITE_URL}/services#move-in-move-out-cleaning`,
        name: 'Move-In and Move-Out Cleaning',
        description:
            'Detailed cleaning services to prepare properties before moving in or after moving out.',
        provider: { '@id': BUSINESS_ID },
        areaServed: 'Accra, Greater Accra Region, Ghana',
    },
    {
        '@type': 'Service',
        '@id': `${SITE_URL}/services#post-construction-cleaning`,
        name: 'Post-Construction Cleaning',
        description:
            'Cleaning services to remove dust, debris and construction residue after renovation or building work.',
        provider: { '@id': BUSINESS_ID },
        areaServed: 'Accra, Greater Accra Region, Ghana',
    },
    {
        '@type': 'Service',
        '@id': `${SITE_URL}/services#event-cleaning`,
        name: 'Before and After Event Cleaning',
        description:
            'Cleaning support to prepare venues before events and restore spaces afterwards.',
        provider: { '@id': BUSINESS_ID },
        areaServed: 'Accra, Greater Accra Region, Ghana',
    },
    {
        '@type': 'Service',
        '@id': `${SITE_URL}/services#carpet-cleaning`,
        name: 'Carpet Cleaning',
        description:
            'Carpet cleaning services to help remove dirt and refresh carpets.',
        provider: { '@id': BUSINESS_ID },
        areaServed: 'Accra, Greater Accra Region, Ghana',
    },
    {
        '@type': 'Service',
        '@id': `${SITE_URL}/services#laundry`,
        name: 'Laundry, Wash, Dry and Iron',
        description:
            'Laundry services including washing, drying and ironing to keep clothes clean and ready to wear.',
        provider: { '@id': BUSINESS_ID },
        areaServed: 'Accra, Greater Accra Region, Ghana',
    },
    {
        '@type': 'Service',
        '@id': `${SITE_URL}/services#equipment-rental`,
        name: 'Cleaning Equipment Rental',
        description:
            'Cleaning equipment rental services for customers who need equipment for their cleaning tasks.',
        provider: { '@id': BUSINESS_ID },
        areaServed: 'Accra, Greater Accra Region, Ghana',
    },
];

export const SERVICES_SCHEMA = withGlobalSchema({
    '@graph': [
        {
            '@type': 'WebPage',
            '@id': `${SITE_URL}/services#webpage`,
            url: `${SITE_URL}/services`,
            name: 'Our Cleaning Services | Sky Limit Cleaning Services',
            description:
                'Explore professional house, office, laundry, carpet, post-construction and other cleaning services offered by Sky Limit Cleaning Services in Accra.',
            isPartOf: { '@id': WEBSITE_ID },
            about: { '@id': BUSINESS_ID },
            mainEntity: {
                '@id': `${SITE_URL}/services#service-list`,
            },
            inLanguage: 'en-GH',
        },
        {
            '@type': 'ItemList',
            '@id': `${SITE_URL}/services#service-list`,
            name: 'Cleaning Services Offered',
            itemListOrder: 'https://schema.org/ItemListUnordered',
            numberOfItems: SERVICE_ITEMS.length,
            itemListElement: SERVICE_ITEMS.map((service, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                item: service,
            })),
        },
    ],
});

// -----------------------------------------------------------------------------
// Pricing and booking page schema
// -----------------------------------------------------------------------------

const PRICE_OFFERS: SchemaNode[] = [
    {
        '@type': 'Offer',
        name: 'Single Room Cleaning',
        price: 1000,
        priceCurrency: 'GHS',
        itemOffered: {
            '@type': 'Service',
            name: 'Single Room Cleaning',
            provider: { '@id': BUSINESS_ID },
        },
    },
    {
        '@type': 'Offer',
        name: 'Chamber and Hall Cleaning',
        price: 1500,
        priceCurrency: 'GHS',
        itemOffered: {
            '@type': 'Service',
            name: 'Chamber and Hall Cleaning',
            provider: { '@id': BUSINESS_ID },
        },
    },
    {
        '@type': 'Offer',
        name: 'Two-Bedroom Cleaning',
        price: 2000,
        priceCurrency: 'GHS',
        itemOffered: {
            '@type': 'Service',
            name: 'Two-Bedroom House Cleaning',
            provider: { '@id': BUSINESS_ID },
        },
    },
    {
        '@type': 'Offer',
        name: 'Three-Bedroom Cleaning',
        price: 3000,
        priceCurrency: 'GHS',
        itemOffered: {
            '@type': 'Service',
            name: 'Three-Bedroom House Cleaning',
            provider: { '@id': BUSINESS_ID },
        },
    },
    {
        '@type': 'Offer',
        name: 'Four-Bedroom Cleaning',
        price: 3500,
        priceCurrency: 'GHS',
        itemOffered: {
            '@type': 'Service',
            name: 'Four-Bedroom House Cleaning',
            provider: { '@id': BUSINESS_ID },
        },
    },
    {
        '@type': 'Offer',
        name: 'Five-Bedroom Cleaning',
        price: 4000,
        priceCurrency: 'GHS',
        itemOffered: {
            '@type': 'Service',
            name: 'Five-Bedroom House Cleaning',
            provider: { '@id': BUSINESS_ID },
        },
    },
    {
        '@type': 'Offer',
        name: 'Full House Cleaning',
        priceSpecification: {
            '@type': 'PriceSpecification',
            minPrice: 2000,
            priceCurrency: 'GHS',
        },
        itemOffered: {
            '@type': 'Service',
            name: 'Full House Cleaning',
            provider: { '@id': BUSINESS_ID },
        },
    },
];

export const PRICING_AND_BOOKING_SCHEMA = withGlobalSchema({
    '@graph': [
        {
            '@type': 'WebPage',
            '@id': `${SITE_URL}/pricing-and-booking#webpage`,
            url: `${SITE_URL}/pricing-and-booking`,
            name: 'Cleaning Prices and Booking | Sky Limit Cleaning Services',
            description:
                'Explore house cleaning prices and book professional cleaning services with Sky Limit Cleaning Services in Accra, Ghana.',
            isPartOf: { '@id': WEBSITE_ID },
            about: { '@id': BUSINESS_ID },
            mainEntity: {
                '@id': `${SITE_URL}/pricing-and-booking#house-cleaning`,
            },
            inLanguage: 'en-GH',
        },
        {
            '@type': 'Service',
            '@id': `${SITE_URL}/pricing-and-booking#house-cleaning`,
            name: 'House Cleaning Services',
            description:
                'Residential cleaning services with prices based on the size and cleaning requirements of the property.',
            provider: { '@id': BUSINESS_ID },
            areaServed: 'Accra, Greater Accra Region, Ghana',
            hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'House Cleaning Price List',
                itemListElement: PRICE_OFFERS,
            },
        },
        {
            '@type': 'FAQPage',
            '@id': `${SITE_URL}/pricing-and-booking#faqs`,
            mainEntity: [
                {
                    '@type': 'Question',
                    name: 'How much does house cleaning cost?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text:
                            'House cleaning prices start from GH₵1,000 for a single room. The final price depends on the size of the property and the cleaning service required.',
                    },
                },
                {
                    '@type': 'Question',
                    name: 'Which areas do you provide cleaning services in?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text:
                            'Sky Limit Cleaning Services provides cleaning services in Accra and the Greater Accra Region of Ghana.',
                    },
                },
                {
                    '@type': 'Question',
                    name: 'How can I book a cleaning service?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text:
                            'You can use the pricing and booking page to enquire about a cleaning service and arrange your booking with Sky Limit Cleaning Services.',
                    },
                },
            ],
        },
    ],
});

// -----------------------------------------------------------------------------
// About page schema
// -----------------------------------------------------------------------------

export const ABOUT_SCHEMA = withGlobalSchema({
    '@type': 'AboutPage',
    '@id': `${SITE_URL}/about#webpage`,
    url: `${SITE_URL}/about`,
    name: 'About Us | Sky Limit Cleaning Services',
    description:
        'Learn about Sky Limit Cleaning Services, our commitment to clean and fresh spaces, and our founder, Robert Akansah.',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
    mainEntity: {
        '@id': FOUNDER_ID,
    },
    inLanguage: 'en-GH',
});

// -----------------------------------------------------------------------------
// Blog listing page schema
// -----------------------------------------------------------------------------

export const BLOG_SCHEMA = withGlobalSchema({
    '@graph': [
        {
            '@type': 'CollectionPage',
            '@id': `${SITE_URL}/blog#webpage`,
            url: `${SITE_URL}/blog`,
            name: 'Cleaning Tips and Guides | Sky Limit Cleaning Services Blog',
            description:
                'Explore cleaning tips, practical guides and helpful advice for maintaining cleaner, fresher homes and workspaces.',
            isPartOf: { '@id': WEBSITE_ID },
            about: { '@id': BUSINESS_ID },
            mainEntity: {
                '@id': `${SITE_URL}/blog#blog`,
            },
            inLanguage: 'en-GH',
        },
        {
            '@type': 'Blog',
            '@id': `${SITE_URL}/blog#blog`,
            url: `${SITE_URL}/blog`,
            name: 'Sky Limit Cleaning Services Blog',
            description:
                'Cleaning tips, practical guides and advice from Sky Limit Cleaning Services.',
            publisher: { '@id': BUSINESS_ID },
            inLanguage: 'en-GH',
        },
    ],
});

// -----------------------------------------------------------------------------
// Individual blog article schema
// -----------------------------------------------------------------------------

export interface BlogArticleSchemaInput {
    title: string;
    slug: string;
    description: string;
    image?: string | null;
    publishedDate?: string | null;
    modifiedDate?: string | null;
    authorName?: string | null;
}

export function createBlogArticleSchema(
    article: BlogArticleSchemaInput,
): SchemaNode {
    const articleUrl = `${SITE_URL}/blog/${encodeURIComponent(article.slug)}`;
    const articleId = `${articleUrl}#blogposting`;
    const imageUrl = article.image || DEFAULT_IMAGE;

    const authorName = article.authorName || 'Sky Limit Cleaning Team';

    const blogPosting: SchemaNode = {
        '@type': 'BlogPosting',
        '@id': articleId,
        headline: article.title,
        description: article.description,
        url: articleUrl,

        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${articleUrl}#webpage`,
        },

        isPartOf: {
            '@id': `${SITE_URL}/blog#blog`,
        },

        image: {
            '@type': 'ImageObject',
            url: imageUrl,
        },

        author: {
            '@type': 'Organization',
            '@id': BUSINESS_ID,
            name: authorName,
        },

        publisher: {
            '@id': BUSINESS_ID,
        },

        inLanguage: 'en-GH',
    };

    if (article.publishedDate) {
        blogPosting['datePublished'] = article.publishedDate;
    }

    if (article.modifiedDate) {
        blogPosting['dateModified'] = article.modifiedDate;
    }

    return withGlobalSchema({
        '@graph': [
            {
                '@type': 'WebPage',
                '@id': `${articleUrl}#webpage`,
                url: articleUrl,
                name: article.title,
                description: article.description,
                isPartOf: { '@id': WEBSITE_ID },
                about: { '@id': BUSINESS_ID },
                primaryImageOfPage: {
                    '@type': 'ImageObject',
                    url: imageUrl,
                },
                mainEntity: {
                    '@id': articleId,
                },
                inLanguage: 'en-GH',
            },
            blogPosting,
        ],
    });
}
