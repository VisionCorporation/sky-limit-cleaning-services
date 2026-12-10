
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({
    path: path.resolve(__dirname, '../.env'),
});

const DOMAIN = 'https://www.skylimitcleaningservices.com';

const CONTENTFUL_SPACE_ID = process.env.CONTENTFUL_SPACE_ID;
const CONTENTFUL_ACCESS_TOKEN = process.env.CONTENTFUL_ACCESS_TOKEN;
const CONTENTFUL_ENVIRONMENT = process.env.CONTENTFUL_ENVIRONMENT || 'master';

const CONTENT_TYPE = 'blogPost';
const CONTENTFUL_LIMIT = 1000;

const DIST_PATH = path.join(
    __dirname,
    '..',
    'dist',
    'sky-limit-cleaning-services',
    'browser',
);

const STATIC_ROUTES = [
    {
        path: '/',
        changefreq: 'weekly',
        priority: '1.0',
    },
    {
        path: '/services',
        changefreq: 'monthly',
        priority: '0.9',
    },
    {
        path: '/pricing-and-booking',
        changefreq: 'monthly',
        priority: '0.9',
    },
    {
        path: '/about',
        changefreq: 'monthly',
        priority: '0.8',
    },
    {
        path: '/blog',
        changefreq: 'weekly',
        priority: '0.9',
    },
];

const escapeXml = (value) =>
    String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');

const validateRoutes = (routes) => {
    const seenPaths = new Set();

    for (const route of routes) {
        if (!route.path.startsWith('/')) {
            throw new Error(`Invalid route: ${route.path}`);
        }

        if (route.path !== '/' && route.path.endsWith('/')) {
            throw new Error(
                `Invalid route: ${route.path}. Remove the trailing slash.`,
            );
        }

        if (seenPaths.has(route.path)) {
            throw new Error(`Duplicate route detected: ${route.path}`);
        }

        seenPaths.add(route.path);
    }
};


const getBlogArticles = async () => {
    if (!CONTENTFUL_SPACE_ID || !CONTENTFUL_ACCESS_TOKEN) {
        throw new Error(
            'Missing CONTENTFUL_SPACE_ID or CONTENTFUL_ACCESS_TOKEN environment variable.',
        );
    }

    const endpoint =
        `https://cdn.contentful.com/spaces/${encodeURIComponent(CONTENTFUL_SPACE_ID)}` +
        `/environments/${encodeURIComponent(CONTENTFUL_ENVIRONMENT)}/entries`;

    const articles = [];
    let skip = 0;
    let total = 0;

    do {
        const params = new URLSearchParams({
            content_type: CONTENT_TYPE,
            'fields.slug[exists]': 'true',
            select: 'sys,fields.slug',
            order: '-sys.updatedAt',
            limit: String(CONTENTFUL_LIMIT),
            skip: String(skip),
        });

        const response = await fetch(`${endpoint}?${params.toString()}`, {
            headers: {
                Authorization: `Bearer ${CONTENTFUL_ACCESS_TOKEN}`,
            },
        });

        if (!response.ok) {
            const errorDetails = await response.text();

            throw new Error(
                `Contentful request failed (${response.status}): ${errorDetails}`,
            );
        }

        const data = await response.json();

        total = data.total;

        for (const item of data.items) {
            const slug = item.fields?.slug;
            const updatedAt = item.sys?.updatedAt;

            if (typeof slug !== 'string' || !slug.trim()) {
                continue;
            }

            articles.push({
                path: `/blog/${encodeURIComponent(slug.trim())}`,
                lastmod: updatedAt,
                changefreq: 'monthly',
                priority: '0.7',
            });
        }

        skip += data.items.length;

        if (data.items.length === 0) {
            break;
        }
    } while (skip < total);

    return articles;
};

const createUrlEntry = (route) => {
    const loc = escapeXml(`${DOMAIN}${route.path}`);

    const lastmod = route.lastmod
        ? `\n        <lastmod>${escapeXml(route.lastmod)}</lastmod>`
        : '';

    return `
    <url>
        <loc>${loc}</loc>${lastmod}
        <changefreq>${route.changefreq}</changefreq>
        <priority>${route.priority}</priority>
    </url>`;
};

const generateSitemap = async () => {
    if (!fs.existsSync(DIST_PATH)) {
        throw new Error(
            `Build output directory not found: ${DIST_PATH}. Run the Angular build first.`,
        );
    }

    const blogArticles = await getBlogArticles();

    const allRoutes = [
        ...STATIC_ROUTES,
        ...blogArticles,
    ];

    validateRoutes(allRoutes);

    const urls = allRoutes.map(createUrlEntry).join('');

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

    const sitemapPath = path.join(DIST_PATH, 'sitemap.xml');

    fs.writeFileSync(
        sitemapPath,
        sitemap.trim() + '\n',
        'utf8',
    );

    console.log('Sitemap generated successfully.');
    console.log(`Static pages: ${STATIC_ROUTES.length}`);
    console.log(`Blog articles: ${blogArticles.length}`);
    console.log(`Total URLs: ${allRoutes.length}`);
    console.log(`Location: ${sitemapPath}`);
};

generateSitemap().catch((error) => {
    console.error('Failed to generate sitemap:', error);
    process.exitCode = 1;
});
