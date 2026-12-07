export const HOME_CLEANING_PRICES = [
    { propertySize: 'Single room', startingPrice: 'GH₵1,000' },
    { propertySize: 'Chamber and hall', startingPrice: 'GH₵1,500' },
    { propertySize: '2 bedroom', startingPrice: 'GH₵2,000' },
    { propertySize: '3 bedroom', startingPrice: 'GH₵3,000' },
    { propertySize: '4 bedroom', startingPrice: 'GH₵3,500' },
    { propertySize: '5 bedroom', startingPrice: 'GH₵4,000' },
    { propertySize: 'Full house', startingPrice: 'From GH₵2,000' },
] as const;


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
        question: 'Do you have your own cleaning equipments?',
        answer: 'Yes, we have all the equipments.',
    },
    {
        id: 'recurring',
        question: 'Can I book recurring cleaning?',
        answer: 'Yes, you can book recurring cleaning.',
    },
] as const;
