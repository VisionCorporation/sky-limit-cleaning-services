
export interface FooterSocialLink {
    name: string;
    url: string;
    ariaLabel: string;
}

export const FOOTER_SOCIAL_LINKS: FooterSocialLink[] = [
    {
        name: 'Facebook',
        url: 'https://web.facebook.com/skylimitcleaningservice',
        ariaLabel: 'Visit Sky Limit Cleaning Services on Facebook'
    },
    {
        name: 'Instagram',
        url: 'https://www.instagram.com/skylimitcleanings',
        ariaLabel: 'Visit Sky Limit Cleaning Services on Instagram'
    },
    {
        name: 'TikTok',
        url: 'https://www.tiktok.com/@skylimitcleanings',
        ariaLabel: 'Visit Sky Limit Cleaning Services on TikTok'
    },
    {
        name: 'WhatsApp',
        url: 'https://wa.me/233548093344',
        ariaLabel: 'Chat with Sky Limit Cleaning Services on WhatsApp'
    }
] as const;

export interface FooterLink {
    label: string;
    path: string;
}

export const FOOTER_LINKS: FooterLink[] = [
    {
        label: 'Home',
        path: '/'
    },
    {
        label: 'Services',
        path: '/services'
    },
    {
        label: 'Pricing & Booking',
        path: '/pricing-and-booking'
    },
    {
        label: 'About',
        path: '/about'
    },
    {
        label: 'Blog',
        path: '/blog'
    }
] as const;


export const FOOTER_SERVICES: string[] = [
    "Home & Office Cleaning",
    "Move-In / Move-Out Cleaning",
    "Post-Construction Cleaning",
    "Event & Carpet Cleaning",
    "Laundry Pickup & Delivery",
    "Equipment Rental"
] as const;

export interface FooterContactInfo {
    type: 'phone' | 'hours' | 'location';
    value: string;
}

export const FOOTER_CONTACT_INFO: FooterContactInfo[] = [
    {
        type: 'phone',
        value: '+233 54 809 3344'
    },
    {
        type: 'hours',
        value: 'Mon–Sat: 7:30 AM – 6:30 PM'
    },
    {
        type: 'location',
        value: 'Amamorley Community Town, Accra'
    }
] as const;