export const SERVICES = [
    {
        title: 'House Cleaning',
        slug: 'house-cleaning',
        icon: 'home',
        imagePosition: 'left',
        image: 'assets/images/house-cleaning.webp',
        imageAlt: 'Spotless modern Ghanaian living room and kitchen',
        description:
            'Regular or one-off cleaning for single rooms, apartments, family homes and villas. We work through kitchens, bathrooms, bedrooms and living areas with care, so you come home to a place that feels fresh and looked after. Prices start from GH₵1,000.',
    },
    {
        title: 'Office Cleaning',
        slug: 'office-cleaning',
        icon: 'office',
        imagePosition: 'right',
        image: 'assets/images/office-cleaning.webp',
        imageAlt: 'Clean modern office workspace in Accra',
        description:
            'A clean office supports health, focus and the impression you make on clients. We offer flexible schedules, from daily upkeep to periodic deep cleans, so we fit around your working hours.',
    },
    {
        title: 'Move-In / Move-Out Cleaning',
        slug: 'move-in-move-out-cleaning',
        icon: 'moving',
        imagePosition: 'left',
        image: 'assets/images/move-in-move-out-cleaning.webp',
        imageAlt: 'Freshly cleaned empty apartment ready for move-in',
        description:
            'Moving is stressful enough. We clean empty properties thoroughly, helping tenants hand back a spotless space and new occupants settle into a home that is truly ready.',
    },
    {
        title: 'Post-Construction Cleaning',
        slug: 'post-construction-cleaning',
        icon: 'construction',
        imagePosition: 'right',
        image: 'assets/images/post-construction-cleaning.webp',
        imageAlt: 'Spotless newly renovated interior after post-construction cleaning',
        description:
            'After the builders leave, the dust stays. We clear debris, remove paint and cement marks, and bring the finish back to life so your new or renovated space is ready to use.',
    },
    {
        title: 'Before & After Event Cleaning',
        slug: 'event-cleaning',
        icon: 'event',
        imagePosition: 'left',
        image: 'assets/images/before-and-after-event-cleaning.webp',
        imageAlt: 'Clean event venue ready for guests',
        description:
            'We prepare your venue before guests arrive and restore it afterwards, so you can focus on the occasion rather than the clean-up.',
    },
    {
        title: 'Carpet Cleaning',
        slug: 'carpet-cleaning',
        icon: 'carpet',
        imagePosition: 'right',
        image: 'assets/images/carpet-cleaning.webp',
        imageAlt: 'Freshly deep-cleaned plush living room carpet',
        description:
            'Carpets trap dust, spills and odours over time. Our deep cleaning lifts out dirt and stains and leaves carpets fresher and more hygienic.',
    },
] as const;


export const LAUNDRY_STEPS = [
    {
        number: 1,
        title: 'Bag it',
        description: 'Put all your dirty clothes in a bag.',
        icon: 'bag',
        showConnector: true,
    },
    {
        number: 2,
        title: 'We pick up',
        description: 'Our team collects from your door.',
        icon: 'truck',
        showConnector: true,
    },
    {
        number: 3,
        title: 'We clean',
        description: 'Washed, dried and ironed with care.',
        icon: 'washing-machine',
        showConnector: true,
    },
    {
        number: 4,
        title: 'We deliver',
        description: 'Clean, folded clothes back to you.',
        icon: 'delivery',
        showConnector: false,
    },
] as const;
