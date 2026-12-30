import haldiImage from '../assets/images/haldi_bride_genda_phool_1797245651611.jpg';

export interface ScheduleItem {
  time: string;
  label: string;
  note?: string;
}

export interface PaletteSwatch {
  name: string;
  hex: string;
}

export interface CeremonyEvent {
  id: 'haldi' | 'nikkah' | 'walima';
  indexLabel: string;
  title: string;
  subtitle: string;
  audienceNote?: string;
  dayName: string;
  dateDisplay: string;
  timeSummary: string;
  timeOfDay: string;
  themeTitle: string;
  themeDescription: string;
  dressCode: string;
  palette: PaletteSwatch[];
  venueName: string;
  venueSubtitle?: string;
  venueAddress: string;
  mapsQuery: string;
  mapsUrl: string;
  imageUrl: string;
  imageAlt: string;
  schedule: ScheduleItem[];
  calendarStart: string;
  calendarEnd: string;
  calendarDescription: string;
}

export const WEDDING_INFO = {
  monogram: 'A & S',
  bride: {
    name: 'Shifa Azam',
    role: 'Dulhan',
    parentsLabel: 'Daughter of',
    parents: 'Md. Aman & Shabana Azam',
    address: '21 Ripon Lane, Kolkata - 700021',
  },
  groom: {
    name: 'Aftabul Haque',
    role: 'Dulha',
    parentsLabel: 'Son of',
    parents: 'Sk. Mukhtarul & Rabia Haque',
    address: 'DTC Southern Height, Joka, Kolkata - 700104',
  },
  hosts: 'Mr. & Mrs. Md. Aman Azam',
  inRemembrance: 'Late Mr. & Mrs. Farooque Azam',
  bismillahArabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  bismillahEnglish: 'In the Name of Allah, the Most Gracious, the Most Merciful',
  quranVerseArabic:
    'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
  quranVerseEnglish:
    'And among His signs is that He created for you mates from among yourselves, that you may dwell in tranquility with them, and He has put love and mercy between your hearts.',
  quranCitation: 'Surah Ar-Rum, 30:21',
  // Saturday, 9th January 2027, 12:00 PM IST (UTC+5:30)
  nikkahTargetIso: '2027-01-09T12:00:00+05:30',
  celebrationSpan: '8 – 10 January 2027',
  city: 'Kolkata, India',
};

export const CEREMONIES: CeremonyEvent[] = [
  {
    id: 'haldi',
    indexLabel: '01',
    title: 'Haldi Celebration',
    subtitle: "Bride's Side Evening Festivity",
    audienceNote: "Exclusive to the Bride's Side",
    dayName: 'Friday',
    dateDisplay: '8th January 2027',
    timeSummary: '7:00 PM Onwards',
    timeOfDay: 'Festive Evening',
    themeTitle: 'Playful & Colourful',
    themeDescription:
      'An intimate, joyful evening filled with marigold blooms, warm glowing diyas, music, laughter, and playful turmeric traditions celebrating the bride.',
    dressCode: 'Vibrant Festive Shades — Marigold, Rose, Mint & Bright Pastels',
    palette: [
      { name: 'Marigold', hex: '#E39B25' },
      { name: 'Festive Rose', hex: '#D66B82' },
      { name: 'Mint Silk', hex: '#8CC4A8' },
      { name: 'Warm Saffron', hex: '#E87B3A' },
    ],
    venueName: 'Heera Banquet',
    venueSubtitle: 'Ripon Street, Central Kolkata',
    venueAddress: 'Heera Banquet, Ripon Street, Kolkata - 700016',
    mapsQuery: 'Heera Banquet, Ripon Street, Kolkata 700016',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Heera+Banquet+Ripon+Street+Kolkata+700016',
    imageUrl: haldiImage,
    imageAlt:
      'Graceful faceless back-view storybook illustration of only the bride in yellow and pink traditional attire surrounded by lush orange and yellow genda ka phool marigold garlands, brass flower bowls, and glowing evening lanterns',
    schedule: [
      {
        time: '07:00 PM',
        label: 'Festivities & Arrival',
        note: 'Floral welcome, music & Haldi ceremony',
      },
      {
        time: '08:30 PM',
        label: 'Dinner & Celebrations',
        note: 'Evening feast with family & close friends',
      },
    ],
    calendarStart: '20270108T133000Z',
    calendarEnd: '20270108T173000Z',
    calendarDescription:
      "Haldi Celebration (Bride's Side) for Shifa Azam at Heera Banquet, Ripon Street, Kolkata - 700016. Theme: Playful & Colourful.",
  },
  {
    id: 'nikkah',
    indexLabel: '02',
    title: 'Nikkah Ceremony',
    subtitle: 'Daytime Celebration Aboard The Ganges Cruise',
    dayName: 'Saturday',
    dateDisplay: '9th January 2027',
    timeSummary: '12:00 PM – 5:00 PM',
    timeOfDay: 'Sunlit Daytime River Cruise',
    themeTitle: 'Ivory, Baby Pink & Light Green Pastels',
    themeDescription:
      'A serene daytime Nikkah set aboard a decorated party boat drifting gently along the Ganges River, framed in pearl ivory, blush baby pink, and tender sage-green florals.',
    dressCode: 'Soft Daytime Pastels — Pearl Ivory, Baby Pink & Light Sage Green',
    palette: [
      { name: 'Pearl Ivory', hex: '#FAF6EE' },
      { name: 'Baby Pink', hex: '#F3D4DC' },
      { name: 'Light Sage', hex: '#CFE0CE' },
      { name: 'Champagne Foil', hex: '#C6A259' },
    ],
    venueName: 'The Ganges Cruise',
    venueSubtitle: 'Party Boat on the Ganges River · Outram Ghat',
    venueAddress: 'The Ganges Cruise, Outram Ghat, Ferry Terminal, Strand Road, Kolkata - 700021',
    mapsQuery: 'Outram Ghat Ferry Terminal, Strand Road, Kolkata 700021',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Outram+Ghat+Ferry+Terminal+Strand+Road+Kolkata+700021',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_4.42.52_PM_73386b37.jpeg',
    imageAlt:
      'Faceless Indian Muslim wedding couple framed by ivory drapes, pastel florals, and warm lanterns, the groom in an ivory gold-embroidered sherwani standing beside the seated bride in a rose-pink and teal-green bridal lehenga',
    schedule: [
      { time: '12:00 PM', label: 'Baraat Arrival', note: 'Welcome at Outram Ghat Ferry Terminal' },
      { time: '01:00 PM', label: 'Cruise Departure', note: 'Boarding & sailing along the Ganges' },
      { time: '02:00 PM', label: 'Nikkah Ceremony', note: 'Solemnization & collective Dua' },
      { time: '03:00 PM', label: 'Royal Lunch', note: 'Daytime banquet on deck' },
      { time: '05:00 PM', label: 'Rukhsati', note: 'Warm farewell & blessings' },
    ],
    calendarStart: '20270109T063000Z',
    calendarEnd: '20270109T113000Z',
    calendarDescription:
      'Nikkah Ceremony of Shifa Azam & Aftabul Haque aboard The Ganges Cruise, Outram Ghat, Ferry Terminal, Strand Road, Kolkata - 700021. Baraat 12:00 PM, Departure 1:00 PM, Nikkah 2:00 PM, Lunch 3:00 PM, Rukhsati 5:00 PM.',
  },
  {
    id: 'walima',
    indexLabel: '03',
    title: 'Walima Reception',
    subtitle: 'Royal Banquet & Candlelit Sufi Night',
    dayName: 'Sunday',
    dateDisplay: '10th January 2027',
    timeSummary: '8:00 PM Onwards',
    timeOfDay: 'Dimly Lit Sufi Evening',
    themeTitle: 'Maroon & Black Sufi Evening',
    themeDescription:
      'An atmospheric night of regal hospitality dressed in deep velvet maroon, midnight black, flickering brass lanterns, royal dining, and soul-stirring live Sufi melodies.',
    dressCode: 'Evening Elegance — Velvet Maroon, Obsidian Black & Antique Gold',
    palette: [
      { name: 'Velvet Maroon', hex: '#5C1626' },
      { name: 'Obsidian Black', hex: '#191616' },
      { name: 'Candlelight Gold', hex: '#D4B062' },
      { name: 'Warm Crimson', hex: '#8A2438' },
    ],
    venueName: 'Ojas Banquets, Kolkata',
    venueSubtitle: '3rd Floor, Haute Street Building · Topsia',
    venueAddress:
      'Ojas Banquets, 3rd Floor, Haute Street Building, 86A, JBS Haldane Avenue, Seal Lane, Topsia, Kolkata - 700046',
    mapsQuery: 'Ojas Banquets Haute Street Building 86A JBS Haldane Avenue Topsia Kolkata 700046',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Ojas+Banquets+Haute+Street+Building+86A+JBS+Haldane+Avenue+Topsia+Kolkata+700046',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_4.41.39_PM_22056bb1.jpeg',
    imageAlt:
      'Faceless Indian Muslim wedding couple on a champagne-gold draped floral stage, the groom in a jet-black antique-gold embroidered sherwani standing beside the seated bride in a deep maroon gold-zari bridal lehenga',
    schedule: [
      { time: '08:00 PM', label: 'Reception', note: 'Welcoming guests in candlelit grandeur' },
      { time: '09:00 PM', label: 'Royal Dinner', note: 'Curated Mughlai & royal banquet feast' },
      { time: '10:30 PM', label: 'Sufi Night', note: 'Intimate live Sufi melodies under warm lanterns' },
    ],
    calendarStart: '20270110T143000Z',
    calendarEnd: '20270110T183000Z',
    calendarDescription:
      'Walima Reception & Sufi Night of Aftabul Haque & Shifa Azam at Ojas Banquets, 3rd Floor, Haute Street Building, 86A, JBS Haldane Avenue, Seal Lane, Topsia, Kolkata - 700046. Reception 8:00 PM, Dinner 9:00 PM, Sufi Night 10:30 PM.',
  },
];

export const ALL_EVENTS_ICS_PATH = '/calendars/shifa-aftabul-all-events.ics';

export function getEventIcsPath(eventId: CeremonyEvent['id']): string {
  return `/calendars/shifa-aftabul-${eventId}.ics`;
}

export function isAppleMobileDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return (
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

export function getGoogleCalendarUrl(event: CeremonyEvent): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.title} — Shifa Azam & Aftabul Haque`,
    dates: `${event.calendarStart}/${event.calendarEnd}`,
    details: event.calendarDescription,
    location: event.venueAddress,
    ctz: 'Asia/Kolkata',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function getAllEventsGoogleCalendarUrl(): string {
  const summaryLines = [
    'Save the Date — Wedding Celebrations of Shifa Azam & Aftabul Haque (Kolkata)',
    '',
    "1. Haldi (Bride's Side Only): Friday, 8th Jan 2027 · 7:00 PM Onwards · Heera Banquet, Ripon Street, Kolkata - 700016",
    '2. Nikkah (The Ganges Cruise): Saturday, 9th Jan 2027 · Baraat 12:00 PM | Departure 1:00 PM | Nikkah 2:00 PM | Lunch 3:00 PM | Rukhsati 5:00 PM · Outram Ghat, Strand Road, Kolkata - 700021',
    '3. Walima Reception & Sufi Night: Sunday, 10th Jan 2027 · Reception 8:00 PM | Dinner 9:00 PM | Sufi Night 10:30 PM · Ojas Banquets, Haute Street Building, Topsia, Kolkata - 700046',
  ].join('\n');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Shifa Azam & Aftabul Haque — Wedding (Haldi, Nikkah & Walima)',
    dates: '20270108/20270111',
    details: summaryLines,
    location: 'Kolkata, West Bengal, India',
    ctz: 'Asia/Kolkata',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Returns a direct Calendar App redirect link with ZERO file downloads:
 * - On iOS (iPhone/iPad): uses webcal:// so Apple's native Calendar app opens directly.
 * - On Android & Desktop: opens Google Calendar directly (Android opens the native Calendar app).
 */
export function getDirectCalendarLink(event?: CeremonyEvent): {
  href: string;
  external: boolean;
} {
  if (isAppleMobileDevice() && typeof window !== 'undefined' && window.location.host) {
    const path = event ? getEventIcsPath(event.id) : ALL_EVENTS_ICS_PATH;
    return {
      href: `webcal://${window.location.host}${path}`,
      external: false,
    };
  }

  return {
    href: event ? getGoogleCalendarUrl(event) : getAllEventsGoogleCalendarUrl(),
    external: true,
  };
}
