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
        title: 'Home Cleaning',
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
];