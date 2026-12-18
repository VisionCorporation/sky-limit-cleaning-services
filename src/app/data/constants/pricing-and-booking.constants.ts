export const HOME_CLEANING_PRICES = [
    { propertySize: 'Single room', startingPrice: 'GH₵1,000' },
    { propertySize: 'Chamber and hall', startingPrice: 'GH₵1,500' },
    { propertySize: '2 bedroom', startingPrice: 'GH₵2,000' },
    { propertySize: '3 bedroom', startingPrice: 'GH₵3,000' },
    { propertySize: '4 bedroom', startingPrice: 'GH₵3,500' },
    { propertySize: '5 bedroom', startingPrice: 'GH₵4,000' },
    { propertySize: 'Full house', startingPrice: 'From GH₵2,000' },
] as const;

interface ServiceDetailConfig {
    label: string;
    options: string[];
}

export const SERVICE_DETAILS = {
    'House Cleaning': {
        label: 'Property size',
        options: [
            'Single room',
            'Chamber and hall',
            '2 bedroom',
            '3 bedroom',
            '4 bedroom',
            '5 bedroom',
            'Full house',
            'Not sure'
        ]
    },

    'Office Cleaning': {
        label: 'Office size',
        options: [
            'Small office',
            'Medium office',
            'Large office',
            'Multiple floors',
            'Not sure'
        ]
    },

    'Move-In / Move-Out Cleaning': {
        label: 'Property size',
        options: [
            'Single room',
            'Chamber and hall',
            '2 bedroom',
            '3 bedroom',
            '4 bedroom',
            '5 bedroom',
            'Full house',
            'Not sure'
        ]
    },

    'Post-Construction Cleaning': {
        label: 'Property size',
        options: [
            'Single room',
            'Chamber and hall',
            '2 bedroom',
            '3 bedroom',
            '4 bedroom',
            '5 bedroom',
            'Full house',
            'Not sure'
        ]
    },

    'Before & After Event Cleaning': {
        label: 'Event / venue size',
        options: [
            'Small event',
            'Medium event',
            'Large event',
            'Not sure'
        ]
    },

    'Carpet Cleaning': {
        label: 'Number of carpets',
        options: [
            '1 carpet',
            '2–3 carpets',
            '4–5 carpets',
            'More than 5 carpets',
            'Not sure'
        ]
    },

    'Laundry (Wash, Dry & Iron)': {
        label: 'Laundry quantity',
        options: [
            'Small load',
            'Medium load',
            'Large load',
            'Bulk laundry',
            'Not sure'
        ]
    },

    'Cleaning Equipment Rental': {
        label: 'Equipment required',
        options: [
            'Vacuum cleaner',
            'Carpet cleaning machine',
            'Pressure washer',
            'Other equipment',
            'Not sure'
        ]
    },

    'Complete Facility Management & House Care': {
        label: 'Type of property care',
        options: [
            'Facility management and care',
        ]
    },


    'Other': {
        label: 'Service description',
        options: []
    }
} satisfies Record<string, ServiceDetailConfig>;

export type ServiceName = keyof typeof SERVICE_DETAILS;

export const SERVICE_SLUG_MAP: Record<string, string> = {
    'house-cleaning': 'House Cleaning',
    'office-cleaning': 'Office Cleaning',
    'move-in-move-out-cleaning': 'Move-In / Move-Out Cleaning',
    'post-construction-cleaning': 'Post-Construction Cleaning',
    'event-cleaning': 'Before & After Event Cleaning',
    'carpet-cleaning': 'Carpet Cleaning',
    'laundry': 'Laundry (Wash, Dry & Iron)',
    'equipment-rental': 'Cleaning Equipment Rental',
    'facility-management-and-house-care':
        'Complete Facility Management & House Care',
    'other': 'Other'
};

export const FAQS = [
    {
        id: 'quote',
        question: 'How do I get a quote?',
        answer: 'Fill in the form above or message us on WhatsApp. We confirm the price before we begin.',
    },
    {
        id: 'pricing',
        question: 'Are your prices fixed?',
        answer: 'They are a guide and they are negotiable. Tell us your budget and the size of the job and we will work with you.',
    },
    {
        id: 'laundry',
        question: 'How does laundry pickup work?',
        answer: 'Bag your clothes and we collect, wash, dry, iron and deliver them back to your door.',
    },
    {
        id: 'equipment',
        question: 'Do you have your own cleaning equipment?',
        answer: 'Yes, we have our own cleaning equipment to ensure efficient and quality service delivery.',
    },
    {
        id: 'recurring',
        question: 'Can I book recurring cleaning?',
        answer: 'Yes, you can book recurring cleaning.',
    },
] as const;
