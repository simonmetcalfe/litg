// Content still to be confirmed or brought back is listed in ./content-todo.md.
// Read it before every update, and remind the person asking about the open items.

// ── Navigation / section headings ────────────────────────
// Single source of truth: heading drives the section h2; label drives the nav tab.
// Keep label short enough to fit the desktop nav bar.
export interface NavLink {
  href: string;
  /** Full heading rendered as the section h2 */
  heading: string;
  /** Nav bar label — may be an abbreviation of heading */
  label: string;
}

export const navLinks: NavLink[] = [
  { href: '#lineup', heading: 'Lineup', label: 'Lineup' },
  { href: '#venue', heading: 'Venue', label: 'Venue' },
  { href: '#activities-and-food', heading: 'Activities & Food', label: 'Activities & Food' },
  { href: '#accommodation', heading: 'Accommodation', label: 'Accommodation' },
  { href: '#tickets', heading: 'Tickets', label: 'Tickets' },
  { href: '#good-to-know', heading: 'Good to Know', label: 'Good to Know' },
  { href: '#map-and-getting-there', heading: 'Map & Getting There', label: 'Directions' },
  { href: '#contact', heading: 'Contact', label: 'Contact' },
  { href: '/2026', heading: '2026 Event', label: '2026 Event' },
];

/** Keyed by section id (without #) for easy lookup in section components. */
export const sectionHeadings = Object.fromEntries(
  navLinks.filter(l => l.href.startsWith('#')).map(l => [l.href.slice(1), l.heading])
) as Record<string, string>;

// ── Lineup (draft — more acts to be added, some may change) ──
export interface Band {
  name: string;
  /** Leave out about, style and photo until confirmed: the card then says "More info coming soon" */
  about?: string;
  style?: string;
  photo?: string;
  listen?: { href: string; label: string };
}

export const lineupBands: Band[] = [
  { name: "MonkeyFist" },
  {
    name: "Fukushima Dolphin",
    about: "Brighton duo blending swirling guitars with driving rhythms and psychedelic production.",
    style: "Indie / Rock / Electronic",
    photo: "photos_bands/band_fukushima_dolphin.jpeg",
    listen: { href: "https://open.spotify.com/artist/6AdQ6qTDQo6wPcBYJ6zQfj", label: "Listen on Spotify" },
  },
  {
    name: "Liv Sangster",
    about: "Brighton multi-instrumentalist releasing freestyle-driven material across voice, beatbox, and layered textures.",
    style: "Dream-pop / Hip-hop / Beatbox",
    photo: "photos_bands/band_liv_sangster.jpeg",
    listen: { href: "https://open.spotify.com/artist/4FCuIRaeCVFJEwfR9e9INY", label: "Listen on Spotify" },
  },
  {
    name: "Kimosabe",
    about: "Female-fronted band rooted in UK sound-system culture — regulars on the local festival circuit.",
    style: "Dub / Funk / Ska / Punk",
    photo: "photos_bands/band_kimosabe.jpeg",
  },
  { name: "Jaws Of Experience" },
  {
    name: "Maii & The Shenanigans",
    about: "Biarritz-born Brighton act blending dreamy trip-hop with rock energy and jazz-tinged, poetic songwriting.",
    style: "Trip-hop / Rock / Jazz",
    photo: "photos_bands/band_maii_and_the_shenanigans.jpeg",
    listen: { href: "https://open.spotify.com/artist/1HDDMpc2ncTw3eosYutXvs", label: "Listen on Spotify" },
  },
  {
    name: "Dark Habit",
    about: "Brighton-based duo playing keys, acoustic guitar, and singing upbeat sad songs.",
    style: "Acoustic / Indie Folk",
    photo: "photos_bands/band_dark_habit.jpeg",
  },
  {
    name: "Howdo Bean & The Dinos",
    about: "Scottish children's entertainment act with catchy dinosaur songs, dancing games, and costumed dinos joining the fun.",
    style: "Children's Music / Acoustic / Family",
    photo: "photos_bands/band_howdo_bean_and_the_dinos.jpeg",
    listen: { href: "https://howdobean.bandcamp.com", label: "Listen on Bandcamp" },
  },
];

export const lineupDjs = [
  "Rogan Josh",
  "AD:Verse",
  "Lanx",
  "Jamma Gold",
  "The Milkman",
  "Grillo",
  "Steve Perrett",
  "Vik",
];

// ── Tickets ──────────────────────────────────────────────
export const ticketUrl =
  'https://www.outtograss.com/product-category/lost-in-the-grass-2027/';

export interface TicketPrice {
  price: string;
  saving?: string;
}

export interface TicketTier {
  name: string;
  dates: string;
  adult: TicketPrice;
  child: TicketPrice;
  soldOut?: boolean;
}

export const ticketTiers: TicketTier[] = [
  {
    name: 'Super Early Bird',
    dates: 'Until 31 Oct 2026',
    adult: { price: '£90', saving: '£30 off' },
    child: { price: '£15', saving: '£20 off' },
    soldOut: true,
  },
  {
    name: 'Early Bird',
    dates: '1 Nov – 30 Nov 2026',
    adult: { price: '£100', saving: '£20 off' },
    child: { price: '£20', saving: '£15 off' },
    soldOut: true,
  },
  {
    name: 'Full Price',
    dates: 'From 1 Dec 2026',
    adult: { price: '£120' },
    child: { price: '£35' },
  },
];

// ── Venue photo carousel sections ────────────────────────
export const venuePhotoSections = [
  {
    label: 'Day',
    images: [
      "photos_venue/day_1.jpeg",
      "photos_venue/day_2.jpeg",
      "photos_venue/day_3.jpeg",
      "photos_venue/day_4.jpeg",
      "photos_venue/day_5.jpg",
      "photos_venue/day_6.jpeg",
    ],
  },
  {
    label: 'Night',
    images: [
      "photos_venue/night_1.jpg",
      "photos_venue/night_2.jpg",
      "photos_venue/night_3.jpeg",
      "photos_venue/night_4.jpeg",
      "photos_venue/night_5.jpeg",
      "photos_venue/night_6.jpeg",
      "photos_venue/night_7.jpg",
      "photos_venue/night_8.jpg",
      "photos_venue/night_9.jpg",
    ],
  },
  {
    label: 'Main Stage',
    images: [
      "photos_venue/main_stage_1.jpeg",
      "photos_venue/main_stage_2.jpeg",
      "photos_venue/main_stage_3.jpeg",
      "photos_venue/main_stage_4.jpeg",
      { src: "photos_venue/main_stage_5.jpeg", position: "50% 30%" },
      "photos_venue/main_stage_6.jpeg",
      "photos_venue/main_stage_7.jpeg",
      "photos_venue/main_stage_8.jpeg",
      "photos_venue/main_stage_9.jpg",
    ],
  },
  {
    label: 'Bar',
    images: [
      "photos_venue/bar_1.jpeg",
      "photos_venue/bar_2.jpeg",
    ],
  },
  {
    label: 'Cafe',
    images: [
      "photos_venue/cafe_1.jpeg",
    ],
  },
  {
    label: 'Aerial',
    images: [
      "photos_venue/aerial_1.jpg",
      "photos_venue/aerial_2.jpeg",
    ],
  },
];

// ── Accommodation photo carousel sections ────────────────
export const accommodationPhotoSections = [
  {
    label: 'Glamping',
    images: [
      "photos_accom/glamping_1.jpeg",
      "photos_accom/glamping_2.jpeg",
      "photos_accom/glamping_3.jpeg",
      "photos_accom/glamping_4.jpeg",
      "photos_accom/glamping_5.jpeg",
      "photos_accom/glamping_6.jpeg",
      "photos_accom/glamping_7.jpg",
      "photos_accom/glamping_8.jpeg",
    ],
  },
  {
    label: 'Lunar tents',
    images: [
      "photos_accom/lunar_tent_1.jpeg",
      "photos_accom/lunar_tent_2.jpeg",
      "photos_accom/lunar_tent_3.jpeg",
    ],
  },
  {
    label: 'Camping',
    images: [
      "photos_accom/camping_1.jpg",
      "photos_accom/camping_2.jpeg",
    ],
  },
];

// ── Activities & Food ─────────────────────────────────────
export interface ActivityItem {
  text: string;
  /** Optional short label shown as a pill next to the title */
  badge?: string;
  /** Optional in-page or external href wrapping the title */
  href?: string;
  /** One schedule line per day — rendered in muted grey under the title */
  times?: string[];
  /** Optional external links shown under the schedule lines */
  links?: { href: string; label: string }[];
  /** Optional call to action, rendered as a button under the links */
  cta?: { href: string; label: string };
}

export interface ActivityCategory {
  id: string;
  emoji: string;
  title: string;
  accent: "orange" | "yellow";
  /** Optional text shown above the items */
  intro?: string;
  /** Show a newsletter sign-up nudge under the items (for placeholder content) */
  newsletterNudge?: boolean;
  items: ActivityItem[];
}

// Activity photo carousel — one button per category, named after the photo files.
export const activityPhotoSections = [
  {
    label: 'Bouncy Castle',
    images: [
      "photos_activities/bouncy_castle.jpg",
    ],
  },
  {
    label: 'Fire Pit & Maze',
    images: [
      "photos_activities/fire_pit_maze_1.jpeg",
    ],
  },
  {
    label: 'Kids Cinema',
    images: [
      "photos_activities/kids_cinema.jpeg",
    ],
  },
  {
    label: 'Sauna',
    images: [
      "photos_activities/sauna_1.jpeg",
      { src: "photos_activities/sauna_2.jpeg", position: "top" },
    ],
  },
  {
    label: 'Wellness',
    images: [
      "photos_activities/wellness_1.jpg",
    ],
  },
];

export const activityCategories: ActivityCategory[] = [
  {
    id: "entertainment",
    emoji: "🎸",
    title: "Entertainment",
    accent: "orange",
    items: [
      { text: "Live music and DJs all weekend" },
      { text: "Acoustic Fireside Jamming" },
      { text: "Fire dancing or LED show" },
      { text: "Fire maze" },
    ],
  },
  {
    id: "kids",
    emoji: "🦕",
    title: "Kids",
    accent: "yellow",
    items: [
      { text: "Kids Cinema" },
      { text: "Kids Disco" },
      { text: "Bouncy Castle & Ball Pit" },
      { text: "Games & Treasure Hunt" },
      { text: "Arts & Crafts" },
    ],
  },
  {
    id: "wellbeing",
    emoji: "🧘",
    title: "Health & Wellbeing",
    accent: "yellow",
    intro:
      "Here's what we're planning for 2027 so far — and more to come:",
    newsletterNudge: true,
    items: [
      { text: "Yoga" },
      { text: "Massage" },
      {
        text: "Sauna & Plunge Pool",
        badge: "New for 2027!",
        links: [{ href: "https://www.banyamasters.com/", label: "from Banya Masters" }],
      },
      { text: "Treatments (more info coming soon)" },
    ],
  },
  {
    id: "more",
    emoji: "🌿",
    title: "More Activities",
    accent: "orange",
    items: [
      { text: "Woodfired Hot Tub" },
      { text: "Woodland walks" },
      { text: "Chillout spaces" },
    ],
  },
];

// ── Good to Know ──────────────────────────────────────────
export interface GoodToKnowItem {
  emoji: string;
  text: string;
  /** Optional call to action shown after the text */
  cta?: { href: string; label: string };
}

export interface GoodToKnowGroup {
  title: string;
  /** Plain text under the heading (not in an item box) */
  intro?: string;
  items: GoodToKnowItem[];
}

export const goodToKnowGroups: GoodToKnowGroup[] = [
  {
    title: 'Fire Safety',
    items: [
      { emoji: '🍖', text: 'BBQs are allowed (subject to weather conditions)' },
      { emoji: '🔥', text: 'Camp fires are allowed (subject to weather conditions)' },
      { emoji: '🍳', text: 'Camping stoves are allowed' },
    ],
  },
  {
    title: 'Camping & Parking',
    items: [
      { emoji: '👶', text: 'This is a family-friendly event — kids are very welcome.' },
      { emoji: '🐕', text: 'Dogs are welcome, but please keep them on a lead in the event spaces. £5 per dog.' },
      { emoji: '🚗', text: 'Parking is available on site, but not next to your tent.' },
      { emoji: '🚰', text: 'Drinking water is available across the site.' },
      { emoji: '🚿', text: 'Hot showers and baby changing facilities are free for all guests.' },
      { emoji: '🧼', text: 'Washing-up stations are available.' },
      { emoji: '⚡', text: 'Electric hookups (IEC 60309 blue plug) are available across the site for £35 for the weekend. You\'ll need a 3-pin mains adaptor — tokens available at the bar.' },
      { emoji: '🚘', text: 'Unfortunately we cannot arrange electric car charging. Please don\'t charge EVs from the campsite hookups — it will cause a power outage across the site.' },
    ],
  },
  {
    title: 'Bar & Food',
    items: [
      { emoji: '🍺', text: 'There\'s a great on-site bar — please support it. You\'re welcome to bring your own drinks for the campsite only.' },
      { emoji: '💵', text: 'Cards are accepted but cash is preferred.' },
    ],
  },
  {
    title: 'Wellness & Activities',
    items: [
      { emoji: '🧖', text: 'The wood-fired hot tub is free.  Children must be accompanied by an adult at all times.' },
      { emoji: '🧘', text: 'Yoga sessions are free (please bring your own mat if you\'d like to join in).' },
      { emoji: '💆', text: 'Massage — price TBC.' },
      { emoji: '♨️', text: 'Sauna & plunge pool — price TBC.' },
      { emoji: '🌿', text: 'Treatments — price TBC.' },
    ],
  },
  {
    title: 'Recycling & Waste',
    items: [

      { emoji: '🚫', text: 'No glass anywhere on site — if you bring it, please take it home.' },
      { emoji: '♻️', text: 'Recycling facilities are available for tins, plastic, cardboard, and food waste. Where possible, please take waste from your own camping home with you.' },
    ],
  },
  {
    title: 'What to Pack',
    items: [
      { emoji: '🧥', text: 'Temperatures drop in the evenings - pack warm layers, extra blankets, and base layers for sleeping.' },
      { emoji: '🩱', text: 'Don\'t forget your swimwear for the hot tub!' },
    ],
  },
];

// ── Opening times ─────────────────────────────────────────
export interface OpeningTime {
  label: string;
  /** One entry per line / day */
  times: string[];
  note?: string;
}

export const openingTimes: OpeningTime[] = [
  { label: "Site Open", times: ["Fri 12pm – Mon 12pm"] },
  {
    label: "Gate",
    times: [
      "Fri 12pm–6pm",
      "Sat 10am–6pm",
      "Sun closed",
    ],
    note: "If you're arriving outside these times, please let us know so we can make arrangements.",
  },
  { label: "Main Stage", times: ["Fri–Sun"] },
  {
    label: "Cafe",
    times: [
      "Fri 5pm–7pm",
      "Sat 9am–11am, 1pm–3pm, 5pm–7pm",
      "Sun 9am–11am, 1pm–3pm, 5pm–7pm",
    ],
  },
  { label: "Bar", times: ["Fri–Sun"] },
  { label: "Kids Disco", times: ["Fri 5pm–6pm"] },
  {
    label: "Kids Cinema",
    times: [
      "Fri 6pm–9pm",
      "Sat 6pm–9pm",
      "Sun 6pm–9pm",
    ],
  },
  { label: "Campfire & Hot Tub", times: ["Fri–Sun"] },
];

// ── Contact & newsletter ─────────────────────────────────
export const contactEmail = 'hello@lostinthegrass.org.uk';

export const instagramHandle = '@l0st_in_the_grass';
export const instagramUrl = 'https://instagram.com/l0st_in_the_grass';

export const newsletterSignupUrl =
  'https://1opxr.mjt.lu/wgt/1opxr/07us/form?c=1f5a6de2';

// ── Directions ────────────────────────────────────────────
export const directions = [
  {
    from: "From M5",
    steps:
      "Junction 7 (Worcester South). Head towards Worcester. Left at first roundabout (signposted to Hereford). Left at fifth roundabout (A4103 signposted to Hereford). Continue along A4103 through Bransford, Leigh Sinton, Storridge. At the top of the steep hill turn right onto the B4220 for Bromyard. OTG is 1.4 miles on the left.",
  },
  {
    from: "From A49",
    steps:
      "At Leominster take A44 to Bromyard. Continue along A44 through Bromyard towards Worcester. 1 mile out of Bromyard turn right onto the B4220 for Malvern. Continue along B4220 for 4 miles, over the crossroads, up the hill and round the 90° left bend. OTG is on the right.",
  },
  {
    from: "From Hereford",
    steps:
      "Take the A4103 towards Worcester. Continue along A4103 for 15 miles through Fromes Hill. 2 miles out of Fromes Hill turn left onto the B4220 for Bromyard. OTG is 1.4 miles on the left.",
  },
];
