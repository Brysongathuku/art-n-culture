export const site = {
  name: 'Art n Culture',
  motto: 'Turning your memories into portraits',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, ''),
  phone: { display: '0743 507 361', international: '254743507361' },
  address: { line1: 'Lois Plaza, Shop No. A49', line2: 'CBD, Nairobi' },
  mapQuery: 'Lois Plaza, Nairobi CBD, Kenya',
  socials: [
    { label: 'Instagram', handle: 'Art_n_Culture', url: 'https://www.instagram.com/art_n_culture/' },
    { label: 'TikTok', handle: 'Art n Culture', url: null },
    { label: 'Facebook', handle: 'Art n Culture', url: null },
  ],
  credit: {
    name: 'Eventix Softwares',
    url: 'https://eventixsoftwares.co.ke/?utm_source=art-n-culture&utm_medium=footer',
    logo: '/eventix-logo.png' as string | null,
  },
} as const;

export const sizes = [
  { id: 'A4', price: 400, width: 21, height: 29.7, use: 'For a desk or shelf', sample: 'white-tee-silver' },
  { id: 'A3', price: 700, width: 29.7, height: 42, use: 'For a bedroom wall', sample: 'couple' },
  { id: 'A2', price: 1500, width: 42, height: 59.4, use: 'For a sitting room', sample: 'red-chair' },
  { id: 'A1', price: 2500, width: 59.4, height: 84.1, use: 'For above the sofa', sample: 'pleated-dress' },
  { id: 'A0', price: 5000, width: 84.1, height: 118.9, use: 'For a whole wall', sample: 'locs-gold' },
] as const;

export type SizeId = (typeof sizes)[number]['id'];
export type Finish = 'gold' | 'silver' | 'flat';

export const signPrice = 500;

export const finishNames: Record<Finish, string> = {
  gold: 'Rounded portrait, gold edge',
  silver: 'Rounded portrait, silver edge',
  flat: 'Mounted portrait, black edge',
};

export const portraits: { id: string; finish: Finish; alt: string; maxWidth: number }[] = [
  { id: 'red-chair', finish: 'flat', maxWidth: 1000, alt: 'Man in sunglasses relaxing in a red wingback chair' },
  { id: 'locs-gold', finish: 'gold', maxWidth: 1000, alt: 'Woman with styled locs in a one-shoulder dress' },
  { id: 'denim-jacket', finish: 'flat', maxWidth: 1000, alt: 'Man in a denim jacket talking on the phone' },
  { id: 'white-tee-silver', finish: 'silver', maxWidth: 1000, alt: 'Woman in a white T-shirt resting her cheek on her hand' },
  { id: 'couple', finish: 'flat', maxWidth: 1000, alt: 'Smiling couple standing in a garden' },
  { id: 'pleated-dress', finish: 'flat', maxWidth: 1000, alt: 'Woman seated in a pleated white dress' },
  { id: 'orange-denim', finish: 'flat', maxWidth: 660, alt: 'Young woman in ripped jeans against an orange backdrop' },
  { id: 'black-gown', finish: 'flat', maxWidth: 1000, alt: 'Smiling woman in a long black off-shoulder dress' },
  { id: 'black-set', finish: 'flat', maxWidth: 660, alt: 'Young woman in black seated on a studio stool' },
];

export const signs = [
  {
    id: 'hustle',
    name: 'Wake up, pray, hustle',
    alt: 'Four hanging boards with blue flowers: Wake up, Pray, Hustle, Everyday',
    boards: [[640, 200], [640, 200], [640, 200], [640, 200]],
  },
  {
    id: 'family',
    name: 'Family, this is us',
    alt: 'Four hanging boards with blue flowers: Family, This is us, Together, Bless this home',
    boards: [[640, 200], [640, 200], [640, 200], [640, 200]],
  },
  {
    id: 'welcome',
    name: 'Welcome to my home',
    alt: 'Five arrow-shaped hanging boards: Welcome to my, Comfortable Happy, Sometime Crazy, Full of Love, Home',
    boards: [[567, 147], [601, 150], [617, 154], [634, 181], [675, 212]],
  },
  {
    id: 'believe',
    name: 'Believe in yourself',
    alt: 'Four hanging boards with sunflowers: Believe in yourself, Let go of what was, Accept what is, Have faith in what will be',
    boards: [[640, 200], [640, 200], [640, 200], [640, 200]],
  },
  {
    id: 'every',
    name: 'Every day God thinks of you',
    alt: 'Four hanging boards with crosses and flowers: Every day God thinks of you, Every hour God looks after you, Every minute God cares for you, Because every second He loves you',
    boards: [[640, 200], [640, 200], [640, 200], [640, 200]],
  },
] as const;

export const navigation = [
  { href: '/#about', label: 'About' },
  { href: '/#portraits', label: 'Our work' },
  { href: '/#prices', label: 'Prices' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/#visit', label: 'Contact' },
];

export const formatPrice = (amount: number) => `KSh ${amount.toLocaleString('en-KE')}`;

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.phone.international}?text=${encodeURIComponent(message)}`;

export const sizeLabel = (size: { width: number; height: number }) =>
  `${Math.round(size.width)} × ${Math.round(size.height)} cm`;

export const orderLink = whatsappLink(`Hi ${site.name}, I'd like to order a portrait.`);

export const directionsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;
export const socialLinks = site.socials.flatMap((social) => (social.url ? [social.url] : []));
export const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=17&output=embed`;
