import { formatPrice, signPrice, sizes } from './site';

export type Photo = { src: string; alt: string; width: number; height: number };
export type Question = { question: string; answer: string };

export type Service = {
  slug: 'photo-portraits' | 'custom-hanging-quotes' | 'event-decoration' | 'karaoke';
  name: string;
  heading: string;
  title: string;
  description: string;
  summary: string;
  intro: string;
  details: string[];
  price: string;
  startingPrice?: number;
  action: string;
  message: string;
  more?: { href: string; label: string };
  steps: { title: string; text: string }[];
  questions: Question[];
  photos: Photo[];
};

const priceList = sizes.map((size) => `${size.id} is ${formatPrice(size.price)}`).join(', ');

export const services: Service[] = [
  {
    slug: 'photo-portraits',
    name: 'Photo portraits',
    heading: 'Photo portraits in Nairobi',
    title: `Photo Portraits in Nairobi from ${formatPrice(sizes[0].price)}`,
    description: `Turn a photo on your phone into a portrait for your wall. Sizes A4 to A0 from ${formatPrice(sizes[0].price)}. Order on WhatsApp or visit us at Lois Plaza, Nairobi CBD.`,
    summary: 'Your own photo, made into a portrait for your wall. Send it from your phone and choose the size you want.',
    intro: 'Some photos deserve more than a phone screen. Send us a picture of your family, your graduation, your wedding or someone you love, and we will make it into a portrait you can hang at home or give as a gift.',
    details: ['Five sizes, from A4 to A0', 'Rounded or straight corners', 'Gold, silver or black edge'],
    price: `From ${formatPrice(sizes[0].price)}`,
    startingPrice: sizes[0].price,
    action: 'Order on WhatsApp',
    message: "I'd like to order a portrait.",
    more: { href: '/#prices', label: 'See sizes and prices' },
    steps: [
      { title: 'Send your photo', text: 'Share it on WhatsApp, or bring it to the shop.' },
      { title: 'Choose your size', text: 'Pick from A4 to A0, and the corners and edge you like.' },
      { title: 'Hang your portrait', text: 'Pick it up at Lois Plaza, ready for your wall.' },
    ],
    questions: [
      { question: 'How much does a photo portrait cost in Nairobi?', answer: `At Art n Culture, ${priceList}.` },
      { question: 'Can I use a photo from my phone?', answer: 'Yes. Send it on WhatsApp as a document so it keeps its full quality. The clearer the photo, the larger you can go.' },
      { question: 'Which portrait size should I choose?', answer: 'A4 and A3 suit a desk, a shelf or a bedroom. A2 and A1 work well in a sitting room. A0 is made to fill a whole wall. You can preview each size on a wall on our website.' },
    ],
    photos: [],
  },
  {
    slug: 'custom-hanging-quotes',
    name: 'Custom hanging quotes',
    heading: 'Custom hanging quotes in Nairobi',
    title: `Custom Hanging Quotes in Nairobi, ${formatPrice(signPrice)}`,
    description: `Hanging quote boards for your home, office or a gift, at ${formatPrice(signPrice)}. Use your own words or pick a ready design. Order on WhatsApp from Nairobi CBD.`,
    summary: 'Words that mean something to you, on boards strung one below the other and ready to hang.',
    intro: 'A verse, a family motto, a welcome for your front door. Tell us the words and we will put them on a set of boards strung together, so all you need is a nail.',
    details: ['Use your own words', 'Or pick one of our ready designs', 'For homes, offices and gifts'],
    price: formatPrice(signPrice),
    startingPrice: signPrice,
    action: 'Order on WhatsApp',
    message: "I'd like a custom hanging quote. The words are: ",
    more: { href: '/#signs', label: 'See the designs' },
    steps: [
      { title: 'Send us your words', text: 'Write your own, or choose one of our ready designs.' },
      { title: 'Agree on the look', text: 'Tell us the colours and flowers you like.' },
      { title: 'Hang it up', text: 'Pick up your boards, already strung together.' },
    ],
    questions: [
      { question: 'Can I choose my own words?', answer: 'Yes. Send us the words on WhatsApp and we will confirm how they fit on the boards.' },
      { question: 'How much is a hanging quote?', answer: `Hanging quotes are ${formatPrice(signPrice)}.` },
    ],
    photos: [],
  },
  {
    slug: 'event-decoration',
    name: 'Event decoration and setup',
    heading: 'Event decoration and setup in Nairobi',
    title: 'Event Decoration and Setup in Nairobi',
    description: 'Balloon arches, tent draping, dressed tables and full setup for baby showers, birthdays, weddings and parties in Nairobi. Ask for a price on WhatsApp.',
    summary: 'Balloon arches, draped tents and dressed tables. We decorate your venue and set it up, so you can enjoy the day.',
    intro: 'From a balloon arch in the garden to a tent full of dressed tables, we bring your colours to the venue and set everything up before your guests arrive.',
    details: ['Balloon arches and printed backdrops', 'Tent draping, tables and chair covers', 'Baby showers, birthdays, weddings and parties'],
    price: 'Price depends on your event',
    action: 'Ask for a price',
    message: "I'd like a price for event decoration and setup. My event date and place are: ",
    steps: [
      { title: 'Tell us about your event', text: 'Send the date, the place, the number of guests and your colours.' },
      { title: 'Get your price', text: 'We agree on the decoration and the cost with you first.' },
      { title: 'Enjoy the day', text: 'We set up at your venue before your guests arrive.' },
    ],
    questions: [
      { question: 'What kinds of events do you decorate?', answer: 'Baby showers, birthdays, weddings, thanksgiving ceremonies and other parties, indoors or outdoors.' },
      { question: 'How much does event decoration cost?', answer: 'It depends on the venue, the number of guests and what you want. Send us the details on WhatsApp and we will give you a price.' },
      { question: 'Can you match my colours?', answer: 'Yes. Tell us your theme colours and we will choose balloons, fabric and table dressing to match.' },
    ],
    photos: [
      { src: '/events/event-decoration-tent-tables.webp', width: 963, height: 1280, alt: 'Tent draped in orange and white with dressed tables, red runners and roses' },
      { src: '/events/event-decoration-balloon-arch.webp', width: 963, height: 1280, alt: 'Blue and white balloon arch around a baby shower backdrop' },
      { src: '/events/event-decoration-garden-balloons.webp', width: 963, height: 1280, alt: 'Balloon garland in a lakeside garden with rose petals on the grass' },
    ],
  },
  {
    slug: 'karaoke',
    name: 'Karaoke performances',
    heading: 'Karaoke for events in Nairobi',
    title: 'Karaoke for Parties and Events in Nairobi',
    description: 'Book karaoke for your birthday, party, social night or work event in Nairobi. Add event decoration and setup from the same team. Ask for a price on WhatsApp.',
    summary: 'We bring karaoke to your event and get your guests up and singing.',
    intro: 'Give your guests the microphone. We bring karaoke to birthdays, social nights and work events, and you can book it together with our decoration so one team handles the whole day.',
    details: ['Private parties and celebrations', 'Social nights and work events', 'Book it alone or with decoration'],
    price: 'Price depends on your event',
    action: 'Ask for a price',
    message: "I'd like a price for a karaoke performance. My event date and place are: ",
    steps: [
      { title: 'Tell us about your event', text: 'Send the date, the place and the number of guests.' },
      { title: 'Get your price', text: 'We agree on the time and the cost with you first.' },
      { title: 'Start singing', text: 'We come to your event and get the karaoke going.' },
    ],
    questions: [
      { question: 'Can I book karaoke and decoration together?', answer: 'Yes. Tell us you need both when you ask for a price.' },
      { question: 'How much does karaoke cost?', answer: 'It depends on the place, the time and the number of guests. Send us the details on WhatsApp and we will give you a price.' },
    ],
    photos: [
      { src: '/events/karaoke-friends-singing.jpg', width: 1504, height: 1000, alt: 'Friends enjoying a karaoke session at an indoor party' },
    ],
  },
];

export const faqs: Question[] = [
  { question: 'How do I order?', answer: 'Message us on WhatsApp at 0743 507 361 with your photo or your words, and tell us the size or design you want. You can also visit the shop.' },
  services[0].questions[0],
  services[0].questions[1],
  services[1].questions[0],
  services[2].questions[0],
  services[3].questions[0],
  { question: 'Where is Art n Culture?', answer: 'We are at Lois Plaza, Shop No. A49, in Nairobi CBD.' },
];
