export type Category = {
  id: string
  name: string
  slug: string
  shortLabel: string
}

export type Review = {
  id: string
  author: string
  rating: number
  date: string
  text: string
  jobType?: string
}

export type BusinessHours = {
  day: string
  hours: string
}

export type PriceGuideRow = {
  label: string
  range: string
}

export type Provider = {
  id: string
  slug: string
  name: string
  categoryId: string
  rating: number
  reviewCount: number
  areasServed: string[]
  city: string
  verified: boolean
  emergency: boolean
  responseTime: string
  description: string
  services: string[]
  tagline?: string
  phone: string
  whatsapp: string
  yearsInBusiness: number
  galleryColors: string[]
  reviews: Review[]
  hours: BusinessHours[]
  joinedYear: number
  jobsCompleted?: number
  /** Rich profile (design reference) */
  subtitle?: string
  listImageUrl?: string
  heroImageUrl?: string
  workPhotoUrls?: string[]
  calloutMin?: number
  calloutMax?: number
  responseMinutes?: number
  availableToday?: boolean
  availableTomorrow?: boolean
  bestMatch?: boolean
  trustTags?: string[]
  verificationBullets?: string[]
  paymentMethods?: string
  distanceKm?: number
  priceGuide?: PriceGuideRow[]
}

export type Urgency = 'emergency' | 'today' | 'week'

const IMG_PLUMBER = 'https://images.unsplash.com/photo-1585704032815-1a382a4148db?auto=format&fit=crop&w=800&q=80'
const IMG_HOME = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80'
const IMG_TRADIE = 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=900&q=80'
const IMG_PLUMB2 = 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=600&q=80'
const IMG_PLUMB3 = 'https://images.unsplash.com/photo-1607472586895-c7d2eacf136e?auto=format&fit=crop&w=600&q=80'

export const categories: Category[] = [
  { id: 'plumber', name: 'Plumbers', slug: 'plumbers', shortLabel: 'Plumbing' },
  { id: 'electrician', name: 'Electricians', slug: 'electricians', shortLabel: 'Electrical' },
  { id: 'handyman', name: 'Handymen', slug: 'handymen', shortLabel: 'Handyman' },
  { id: 'carpenter', name: 'Carpenters', slug: 'carpenters', shortLabel: 'Carpentry' },
  { id: 'painter', name: 'Painters', slug: 'painters', shortLabel: 'Painting' },
  { id: 'appliance', name: 'Appliance repair', slug: 'appliance-repair', shortLabel: 'Appliances' },
  { id: 'gate', name: 'Gate motors', slug: 'gate-motors', shortLabel: 'Gate motors' },
  { id: 'roof', name: 'Roof repair', slug: 'roof-repair', shortLabel: 'Roofs' },
  { id: 'waterproof', name: 'Waterproofing', slug: 'waterproofing', shortLabel: 'Waterproofing' },
  { id: 'aircon', name: 'Aircon repair', slug: 'aircon-repair', shortLabel: 'Aircon' },
]

export const suburbs = [
  { name: 'Durban', region: 'KZN' },
  { name: 'Umhlanga', region: 'KZN' },
  { name: 'Phoenix', region: 'KZN' },
  { name: 'Chatsworth', region: 'KZN' },
  { name: 'Ballito', region: 'KZN' },
  { name: 'Pinetown', region: 'KZN' },
  { name: 'Pietermaritzburg', region: 'KZN' },
  { name: 'Durban North', region: 'KZN' },
  { name: 'Morningside', region: 'KZN' },
  { name: 'Cape Town', region: 'WC' },
  { name: 'Sea Point', region: 'WC' },
  { name: 'Johannesburg', region: 'GP' },
  { name: 'Sandton', region: 'GP' },
]

export const seoLinks = [
  { label: 'Plumbers in Umhlanga', href: '/search?category=plumbers&location=Umhlanga' },
  { label: 'Electricians in Chatsworth', href: '/search?category=electricians&location=Chatsworth' },
  { label: 'Handymen in Ballito', href: '/search?category=handymen&location=Ballito' },
  { label: 'Gate motor techs in Phoenix', href: '/search?category=gate-motors&location=Phoenix' },
  { label: 'Roof repair in Pinetown', href: '/search?category=roof-repair&location=Pinetown' },
  { label: 'Appliance repair in Durban North', href: '/search?category=appliance-repair&location=Durban+North' },
  { label: 'Painters in Sea Point', href: '/search?category=painters&location=Sea+Point' },
  { label: 'Aircon repair in Sandton', href: '/search?category=aircon-repair&location=Sandton' },
  { label: 'Waterproofing in Pietermaritzburg', href: '/search?category=waterproofing&location=Pietermaritzburg' },
  { label: 'Carpenters in Morningside', href: '/search?category=carpenters&location=Morningside' },
]

export const providers: Provider[] = [
  {
    id: '0',
    slug: 'kings-plumbing',
    name: 'Kings Plumbing',
    categoryId: 'plumber',
    rating: 4.8,
    reviewCount: 128,
    areasServed: ['Umhlanga', 'Durban North', 'La Lucia', 'Glenashley'],
    city: 'Umhlanga',
    verified: true,
    emergency: true,
    responseTime: 'Usually within 8 min',
    responseMinutes: 8,
    subtitle: 'Verified plumber in Umhlanga',
    description:
      'Registered plumbing team for homes and apartments across the north coast corridor. We’re fussy about neat finishes, honest pricing, and explaining what actually failed before we start.',
    services: [
      'Burst pipes',
      'Leaking pipes',
      'Blocked drains',
      'Geyser repairs',
      'Geyser installations',
      'Leak detection',
      'Bathroom plumbing',
      'Maintenance',
    ],
    phone: '+27310001122',
    whatsapp: '27820001122',
    yearsInBusiness: 6,
    jobsCompleted: 920,
    galleryColors: ['#127C56', '#0f766e', '#111827'],
    listImageUrl: IMG_PLUMBER,
    heroImageUrl: IMG_PLUMBER,
    workPhotoUrls: [IMG_PLUMB2, IMG_PLUMB3, IMG_PLUMBER],
    calloutMin: 450,
    calloutMax: 650,
    availableToday: true,
    availableTomorrow: true,
    bestMatch: true,
    trustTags: ['ID checked', 'Work photos', 'PIRB registered'],
    verificationBullets: [
      'ID & address verified',
      'PIRB registered plumber',
      'Work photos verified',
      '100+ customer reviews',
      'Average response: 8 min',
      '5+ years on FixLocal',
    ],
    paymentMethods: 'Cash, EFT, Card',
    distanceKm: 12,
    priceGuide: [
      { label: 'Typical call-out', range: 'R450 – R650' },
      { label: 'Geyser repair', range: 'R650 – R1,200' },
      { label: 'Leak detection', range: 'R550 – R950' },
      { label: 'Blocked drain', range: 'R450 – R850' },
    ],
    joinedYear: 2019,
    reviews: [
      {
        id: 'rk1',
        author: 'Tshepo M.',
        rating: 5,
        date: '2025-04-12',
        jobType: 'Burst pipe',
        text: 'WhatsApp’d photos at 6pm — they arrived quickly, fixed it properly, and left the kitchen tidy.',
      },
      {
        id: 'rk2',
        author: 'Anika R.',
        rating: 5,
        date: '2025-03-30',
        jobType: 'Geyser element',
        text: 'Clear quote before work started. Professional team — will use again.',
      },
    ],
    hours: [
      { day: 'Mon–Fri', hours: '07:30–17:30' },
      { day: 'Sat', hours: '08:00–13:00' },
      { day: 'Sun', hours: 'Emergency only' },
    ],
  },
  {
    id: '1',
    slug: 'durban-north-plumbing-co',
    name: 'Durban North Plumbing Co.',
    categoryId: 'plumber',
    rating: 4.9,
    reviewCount: 186,
    areasServed: ['Durban North', 'Umhlanga', 'La Lucia'],
    city: 'Durban North',
    verified: true,
    emergency: true,
    responseTime: 'Usually within 20 min',
    tagline: 'Burst geyser? We’re on our way.',
    description:
      'Family-run team covering Durban North and the coast. We handle geysers, leaks, blocked drains and bathroom installs — neat work, upfront quotes, and we clean up after ourselves.',
    services: ['Geyser repair', 'Leak detection', 'Drain clearing', 'Bathroom installs'],
    phone: '+27311234567',
    whatsapp: '27821234567',
    yearsInBusiness: 14,
    jobsCompleted: 2400,
    galleryColors: ['#127C56', '#0d5c40', '#1a9d6e'],
    joinedYear: 2021,
    reviews: [
      {
        id: 'r1',
        author: 'Sarah N.',
        rating: 5,
        date: '2025-04-02',
        jobType: 'Geyser replacement',
        text: 'Called at 6am with a burst geyser. Someone was here before 8. Fair pricing and they explained everything clearly.',
      },
      {
        id: 'r2',
        author: 'Johan V.',
        rating: 5,
        date: '2025-03-18',
        jobType: 'Blocked drain',
        text: 'Sorted our kitchen drain without drama. Professional from WhatsApp to invoice.',
      },
    ],
    hours: [
      { day: 'Mon–Fri', hours: '07:00–18:00' },
      { day: 'Sat', hours: '08:00–14:00' },
      { day: 'Sun', hours: 'Emergency only' },
    ],
    subtitle: 'Verified plumbers across Durban North',
    listImageUrl: IMG_PLUMBER,
    calloutMin: 450,
    calloutMax: 850,
    responseMinutes: 20,
    availableToday: true,
    availableTomorrow: true,
    trustTags: ['ID checked', 'Work photos'],
  },
  {
    id: '2',
    slug: 'mthembu-electrical-services',
    name: 'Mthembu Electrical Services',
    categoryId: 'electrician',
    rating: 4.8,
    reviewCount: 124,
    areasServed: ['Chatsworth', 'Phoenix', 'Pinetown'],
    city: 'Chatsworth',
    verified: true,
    emergency: true,
    responseTime: 'Usually within 30 min',
    tagline: 'COC-compliant domestic and light commercial.',
    description:
      'Registered electrician for rewires, DB upgrades, fault finding and generator changeovers. We issue COCs and walk you through what needs doing — no scary surprises.',
    services: ['COC inspections', 'DB upgrades', 'Fault finding', 'Lighting installs'],
    phone: '+27319876543',
    whatsapp: '27839876543',
    yearsInBusiness: 9,
    jobsCompleted: 890,
    galleryColors: ['#111827', '#374151', '#127C56'],
    joinedYear: 2022,
    reviews: [
      {
        id: 'r3',
        author: 'Priya M.',
        rating: 5,
        date: '2025-04-10',
        jobType: 'DB upgrade',
        text: 'Thabo and team upgraded our DB after load shedding damage. Neat trunking, clear photos of the work.',
      },
    ],
    hours: [
      { day: 'Mon–Sat', hours: '07:30–17:30' },
      { day: 'Sun', hours: 'Emergency call-outs' },
    ],
    listImageUrl:
      'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80',
    calloutMin: 500,
    calloutMax: 750,
    responseMinutes: 30,
    availableToday: true,
    trustTags: ['ID checked', 'Insurance verified'],
  },
  {
    id: '3',
    slug: 'fixit-handyman-durban',
    name: 'FixIt Handyman Durban',
    categoryId: 'handyman',
    rating: 4.7,
    reviewCount: 92,
    areasServed: ['Durban', 'Morningside', 'Berea'],
    city: 'Durban',
    verified: true,
    emergency: false,
    responseTime: 'Usually within 2 hours',
    tagline: 'Small jobs done properly.',
    description:
      'Shelving, mounting TVs, minor repairs, flat-pack builds and those odd jobs that never get ticked off. Send a photo on WhatsApp — we’ll quote before we come out.',
    services: ['Mounting & shelving', 'Flat-pack builds', 'Minor repairs', 'Touch-ups'],
    phone: '+27315550123',
    whatsapp: '27825550123',
    yearsInBusiness: 6,
    galleryColors: ['#F6A623', '#127C56', '#E5E0D8'],
    joinedYear: 2023,
    reviews: [
      {
        id: 'r4',
        author: 'Lee-Ann K.',
        rating: 5,
        date: '2025-03-28',
        jobType: 'TV mount + cables',
        text: 'On time, brought the right brackets, and patched the wall where the old bracket was. Rare find.',
      },
    ],
    hours: [
      { day: 'Mon–Fri', hours: '08:00–17:00' },
      { day: 'Sat', hours: '09:00–13:00' },
      { day: 'Sun', hours: 'Closed' },
    ],
  },
  {
    id: '4',
    slug: 'coastline-roof-repairs',
    name: 'Coastline Roof Repairs',
    categoryId: 'roof',
    rating: 4.9,
    reviewCount: 67,
    areasServed: ['Ballito', 'Salt Rock', 'Umhlanga'],
    city: 'Ballito',
    verified: true,
    emergency: true,
    responseTime: 'Usually within 45 min',
    tagline: 'Coastal weather is harsh — we’ve got you.',
    description:
      'Tile replacements, valley repairs, waterproofing touch-ups and storm damage. We photograph the problem on the roof and send options before we start.',
    services: ['Tile repair', 'Valley & flashing', 'Storm checks', 'Gutter clearing'],
    phone: '+27327770011',
    whatsapp: '27827770011',
    yearsInBusiness: 11,
    jobsCompleted: 520,
    galleryColors: ['#1e3a5f', '#127C56', '#94a3b8'],
    joinedYear: 2022,
    reviews: [
      {
        id: 'r5',
        author: 'Greg P.',
        rating: 5,
        date: '2025-04-01',
        jobType: 'Storm leak',
        text: 'After the last big wind, we had a drip in the ceiling. They found cracked tiles same day.',
      },
    ],
    hours: [
      { day: 'Mon–Fri', hours: '07:00–17:00' },
      { day: 'Sat', hours: '08:00–12:00' },
      { day: 'Sun', hours: 'Emergency only' },
    ],
  },
  {
    id: '5',
    slug: 'ballito-appliance-care',
    name: 'Ballito Appliance Care',
    categoryId: 'appliance',
    rating: 4.8,
    reviewCount: 54,
    areasServed: ['Ballito', 'Tongaat', 'Umhlanga'],
    city: 'Ballito',
    verified: true,
    emergency: false,
    responseTime: 'Usually same day',
    tagline: 'Washing machines, fridges, ovens — we come to you.',
    description:
      'On-site diagnostics with honest advice on repair vs replace. We carry common parts for major brands and book a return slot if we need to order.',
    services: ['Washing machines', 'Fridges', 'Ovens & stoves', 'Dishwashers'],
    phone: '+27328889900',
    whatsapp: '27828889900',
    yearsInBusiness: 8,
    galleryColors: ['#0f766e', '#127C56', '#ccfbf1'],
    joinedYear: 2023,
    reviews: [
      {
        id: 'r6',
        author: 'Michelle D.',
        rating: 5,
        date: '2025-03-12',
        jobType: 'Fridge not cooling',
        text: 'Quoted before they ordered parts. Fridge has been perfect since.',
      },
    ],
    hours: [
      { day: 'Mon–Fri', hours: '08:00–16:30' },
      { day: 'Sat', hours: '08:00–12:00' },
      { day: 'Sun', hours: 'Closed' },
    ],
  },
  {
    id: '6',
    slug: 'phoenix-gate-motors',
    name: 'Phoenix Gate Motors',
    categoryId: 'gate',
    rating: 4.9,
    reviewCount: 201,
    areasServed: ['Phoenix', 'Verulam', 'Mount Edgecombe'],
    city: 'Phoenix',
    verified: true,
    emergency: true,
    responseTime: 'Usually within 25 min',
    tagline: 'Stuck outside? We prioritise call-outs.',
    description:
      'Centurion, Gemini, ET — installs, servicing and remotes. If your motor is on its last legs, we’ll tell you straight and price a replacement properly.',
    services: ['Motor replacement', 'Service & oil', 'Remotes & battery', 'Intercom add-ons'],
    phone: '+27324443322',
    whatsapp: '27824443322',
    yearsInBusiness: 12,
    jobsCompleted: 3100,
    galleryColors: ['#111827', '#F6A623', '#E7F6EF'],
    joinedYear: 2020,
    reviews: [
      {
        id: 'r7',
        author: 'Ravi S.',
        rating: 5,
        date: '2025-04-08',
        jobType: 'Motor swap',
        text: 'Same-day swap after lightning hit the board. Tested everything before they left.',
      },
    ],
    hours: [
      { day: 'Mon–Sun', hours: '07:00–19:00' },
    ],
  },
  {
    id: '7',
    slug: 'atlantic-aircon-cape-town',
    name: 'Atlantic Aircon Cape Town',
    categoryId: 'aircon',
    rating: 4.7,
    reviewCount: 78,
    areasServed: ['Sea Point', 'Camps Bay', 'City Bowl'],
    city: 'Cape Town',
    verified: true,
    emergency: false,
    responseTime: 'Usually within 4 hours',
    tagline: 'Split systems serviced right.',
    description:
      'Deep cleans, regas, fault finding and new installs for apartments and homes. We work around loadshedding schedules where we can.',
    services: ['Service & clean', 'Regas', 'Installs', 'Fault finding'],
    phone: '+27215556677',
    whatsapp: '27825556677',
    yearsInBusiness: 7,
    galleryColors: ['#0369a1', '#127C56', '#e0f2fe'],
    joinedYear: 2023,
    reviews: [
      {
        id: 'r8',
        author: 'Tom W.',
        rating: 4,
        date: '2025-02-20',
        jobType: 'Annual service',
        text: 'Good service — a bit of dust after the clean but they came back to wipe it without fuss.',
      },
    ],
    hours: [
      { day: 'Mon–Fri', hours: '08:00–17:00' },
      { day: 'Sat', hours: '08:00–13:00' },
      { day: 'Sun', hours: 'Closed' },
    ],
  },
  {
    id: '8',
    slug: 'sandton-waterproofing-pros',
    name: 'Sandton Waterproofing Pros',
    categoryId: 'waterproof',
    rating: 4.8,
    reviewCount: 41,
    areasServed: ['Sandton', 'Rosebank', 'Johannesburg'],
    city: 'Johannesburg',
    verified: true,
    emergency: false,
    responseTime: 'Usually next business day',
    tagline: 'Torch-on, membranes, damp proofing.',
    description:
      'Commercial and residential waterproofing with warranties you can actually read. Site inspection includes moisture mapping photos.',
    services: ['Torch-on', 'Damp proofing', 'Balconies', 'Planter boxes'],
    phone: '+27118889900',
    whatsapp: '27818889900',
    yearsInBusiness: 15,
    galleryColors: ['#57534e', '#127C56', '#d6d3d1'],
    joinedYear: 2021,
    trustTags: ['ID checked', 'Insurance verified'],
    reviews: [
      {
        id: 'r9',
        author: 'Nomsa T.',
        rating: 5,
        date: '2025-03-05',
        jobType: 'Balcony leak',
        text: 'They showed us exactly where water was tracking. Fixed first time.',
      },
    ],
    hours: [
      { day: 'Mon–Fri', hours: '07:30–16:30' },
      { day: 'Sat', hours: 'By appointment' },
      { day: 'Sun', hours: 'Closed' },
    ],
  },
]

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id)
}

export function getProviderBySlug(slug: string): Provider | undefined {
  return providers.find((p) => p.slug === slug)
}

export function getProviderTrustTags(p: Provider): string[] {
  if (p.trustTags?.length) return p.trustTags
  if (p.verified) return ['ID checked', 'Work photos']
  return []
}

export function providerThumbUrl(p: Provider): string {
  return (
    p.listImageUrl ??
    {
      plumber: IMG_PLUMBER,
      electrician:
        'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80',
      handyman: IMG_TRADIE,
      carpenter:
        'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
      painter:
        'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=800&q=80',
      appliance:
        'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80',
      gate: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80',
      roof: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?auto=format&fit=crop&w=800&q=80',
      waterproof:
        'https://images.unsplash.com/photo-1503389152951-9f343605f61e?auto=format&fit=crop&w=800&q=80',
      aircon:
        'https://images.unsplash.com/photo-1631540575826-4b3f1bc948bc?auto=format&fit=crop&w=800&q=80',
    }[p.categoryId] ??
    IMG_TRADIE
  )
}

export const heroHomeImageUrl = IMG_HOME

export const featuredProviderSlugs = [
  'kings-plumbing',
  'durban-north-plumbing-co',
  'mthembu-electrical-services',
  'phoenix-gate-motors',
]

export type PricingPlan = {
  id: string
  name: string
  price: string
  period: string
  tagline: string
  features: string[]
  highlight?: boolean
}

export const pricingPlans: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 'R0',
    period: 'forever',
    tagline: 'Get listed and start showing up',
    features: ['Basic listing', 'Suburb search visibility', '3 leads / month', 'WhatsApp button'],
  },
  {
    id: 'starter',
    name: 'Starter',
    price: 'R49',
    period: 'month',
    tagline: 'For solo tradies serious about growth',
    features: ['Verified badge', '15 leads / month', 'Photo gallery', 'Lead alerts'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 'R99',
    period: 'month',
    tagline: 'Most chosen by small businesses',
    features: ['Unlimited leads', 'Priority in search', 'Profile insights', 'Response tracking'],
    highlight: true,
  },
  {
    id: 'featured',
    name: 'Featured',
    price: 'R399',
    period: 'month',
    tagline: 'Stand out in your corridor',
    features: ['Top placement', 'Available today badge', 'Workshop visit verification', 'Priority support'],
  },
]
