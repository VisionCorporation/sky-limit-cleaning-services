export type ServiceIcon =
    | 'home'
    | 'office'
    | 'moving'
    | 'construction'
    | 'event'
    | 'carpet'
    | 'laundry'
    | 'equipment';

export interface Service {
    title: string;
    description: string;
    icon: ServiceIcon;
}

export const SERVICES: Service[] = [
    {
        title: 'House Cleaning',
        description: 'A fresh, healthy home on your schedule',
        icon: 'home'
    },
    {
        title: 'Office Cleaning',
        description: 'A workplace your team and clients notice',
        icon: 'office'
    },
    {
        title: 'Move-In / Move-Out Cleaning',
        description: 'Hand over or settle in with ease',
        icon: 'moving'
    },
    {
        title: 'Post-Construction Cleaning',
        description: 'Dust, debris and paint marks, gone',
        icon: 'construction'
    },
    {
        title: 'Before & After Event Cleaning',
        description: 'Ready for guests, reset afterwards',
        icon: 'event'
    },
    {
        title: 'Carpet Cleaning',
        description: 'Deep cleaning that lifts out dirt and stains',
        icon: 'carpet'
    },
    {
        title: 'Laundry (Wash, Dry & Iron)',
        description: 'Picked up and delivered to your door',
        icon: 'laundry'
    },
    {
        title: 'Cleaning Equipment Rental',
        description: 'Professional tools for your own jobs',
        icon: 'equipment'
    }
] as const;

export type LaundryProcessIcon =
    | 'bag'
    | 'pickup'
    | 'washing-machine'
    | 'delivery';

export interface LaundryProcessStep {
    step: number;
    title: string;
    description: string;
    icon: LaundryProcessIcon;
}

export const LAUNDRY_PROCESS: LaundryProcessStep[] = [
    {
        step: 1,
        title: 'Bag it.',
        description: 'Put all your dirty clothes in a bag.',
        icon: 'bag'
    },
    {
        step: 2,
        title: 'We pick up.',
        description: 'Our team collects from your door.',
        icon: 'pickup'
    },
    {
        step: 3,
        title: 'We clean.',
        description: 'Washed, dried and washing-machineed with care.',
        icon: 'washing-machine'
    },
    {
        step: 4,
        title: 'We deliver.',
        description: 'Clean, folded clothes back to you.',
        icon: 'delivery'
    }
] as const;

export const REASONS = [
    {
        title: 'Experience that goes back years',
        description: 'Our founder has worked in professional cleaning since his teens.',
        icon: 'experience',
    },
    {
        title: 'Quotes that make sense',
        description: 'You see what you are paying for before we start.',
        icon: 'quotes',
    },
    {
        title: 'Attention to detail',
        description: 'We do not leave until the space meets our standard.',
        icon: 'details',
    },
    {
        title: 'Flexible and reliable',
        description: 'Homes, offices and institutions, on your timing.',
        icon: 'reliable',
    },
] as const;

export const REVIEWS = [
    {
        name: 'Akosua Boateng',
        comment:
            'They handled our move-in deep clean in East Legon. Every bathroom tile, kitchen cabinet, and window track was spotless.',
    },
    {
        name: 'Kofi Owusu-Ansah',
        comment:
            'We use Sky Limit for both our Airport Residential office and weekly laundry pickup. Always punctual and transparent with quotes.',
    },
    {
        name: 'Efua Quartey',
        comment:
            'After our renovation in Cantonments, the cement dust was everywhere. Their post-construction crew made the place livable in one day.',
    },
] as const;