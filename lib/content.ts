export type Destination = {
  name: string;
  descriptor: string;
  region: string;
  image: string;
  size: "wide" | "tall" | "standard";
};

export type Experience = {
  title: string;
  eyebrow: string;
  description: string;
  image: string;
};

export type Feature = {
  title: string;
  description: string;
  icon: "concierge" | "network" | "itinerary" | "access" | "logistics";
};

export type Residence = {
  location: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
};

export type Story = {
  category: string;
  title: string;
  excerpt: string;
  image: string;
};

export type Testimonial = {
  quote: string;
  attribution: string;
};

export const destinations: Destination[] = [
  {
    name: "Amalfi Coast",
    descriptor: "Cliffside villas, hand-laid terraces, and private launches at first light.",
    region: "Italy",
    image: "/images/destination-amalfi.jpg",
    size: "wide",
  },
  {
    name: "Kyoto",
    descriptor: "Temple gardens, private tea ceremonies, and ryokan stillness.",
    region: "Japan",
    image: "/images/destination-kyoto.jpg",
    size: "standard",
  },
  {
    name: "Marrakech",
    descriptor: "Riad courtyards, desert routes, and after-hours ateliers.",
    region: "Morocco",
    image: "/images/destination-marrakech.jpg",
    size: "tall",
  },
  {
    name: "Patagonia",
    descriptor: "Glacial horizons, fly-in lodges, and weather read by expert guides.",
    region: "Chile",
    image: "/images/destination-patagonia.jpg",
    size: "standard",
  },
  {
    name: "St. Moritz",
    descriptor: "Alpine salons, pristine pistes, and a slower winter ritual.",
    region: "Switzerland",
    image: "/images/destination-st-moritz.jpg",
    size: "standard",
  },
  {
    name: "Zanzibar",
    descriptor: "Spice islands, carved dhows, and a private house on the tide line.",
    region: "Tanzania",
    image: "/images/destination-zanzibar.jpg",
    size: "wide",
  },
];

export const experiences: Experience[] = [
  {
    title: "Private Yacht Charters",
    eyebrow: "Mediterranean by water",
    description:
      "A captain-led itinerary through concealed coves, chef-prepared lunches, and slow evenings anchored beyond the day fleet.",
    image: "/images/experience-yacht.jpg",
  },
  {
    title: "Architectural Retreats",
    eyebrow: "Design-led stays",
    description:
      "Residences selected for material integrity, quiet service, and a point of view that could only belong to its landscape.",
    image: "/images/experience-architecture.jpg",
  },
  {
    title: "Desert Astronomy Journeys",
    eyebrow: "Night-sky access",
    description:
      "A private camp beneath protected skies, guided by astronomers, desert naturalists, and an impeccable field team.",
    image: "/images/experience-desert.jpg",
  },
  {
    title: "Alpine Wellness Escapes",
    eyebrow: "High-altitude restoration",
    description:
      "Mountain spas, physician-led protocols, and days arranged around snow, silence, thermal rituals, and absolute discretion.",
    image: "/images/experience-alpine.jpg",
  },
];

export const features: Feature[] = [
  {
    title: "24/7 Private Office",
    description:
      "A senior travel director and concierge team stay close before departure, while abroad, and after you return.",
    icon: "concierge",
  },
  {
    title: "Invitation-Only Network",
    description:
      "We work through a discreet partner circle of hoteliers, guides, curators, captains, chefs, and estate owners.",
    icon: "network",
  },
  {
    title: "Tailor-Made Itineraries",
    description:
      "Every journey is composed around your pace, privacy requirements, design taste, and appetite for discovery.",
    icon: "itinerary",
  },
  {
    title: "Rare Private Access",
    description:
      "From closed-door collections to secluded landscapes, we arrange moments that cannot be booked conventionally.",
    icon: "access",
  },
  {
    title: "Seamless Global Logistics",
    description:
      "Aviation, ground movement, residences, security, wellness, and dining are orchestrated into one calm experience.",
    icon: "logistics",
  },
];

export const residences: Residence[] = [
  {
    location: "Ravello, Italy",
    title: "Villa Serafina",
    description:
      "A restored stone residence above the coast with terraced gardens, a shaded pool, and private boat access below.",
    image: "/images/residence-serafina.jpg",
    tags: ["Private Chef", "Sea View", "Garden Pool"],
  },
  {
    location: "Higashiyama, Kyoto",
    title: "The Willow House",
    description:
      "A contemporary machiya residence with cedar baths, an inner garden, and a host versed in ceremony and cuisine.",
    image: "/images/residence-kyoto.jpg",
    tags: ["Tea Room", "Cedar Bath", "Historic Quarter"],
  },
  {
    location: "Valais, Switzerland",
    title: "Maison des Cimes",
    description:
      "An alpine estate with mountain-facing suites, a private wellness floor, and direct access to guided winter terrain.",
    image: "/images/residence-valais.jpg",
    tags: ["Mountain Spa", "Fire Salon", "Ski Access"],
  },
];

export const stories: Story[] = [
  {
    category: "Private Access",
    title: "The New Etiquette of Invisible Service",
    excerpt:
      "How the best journeys are increasingly defined by what never needs to be requested twice.",
    image: "/images/journal-access.jpg",
  },
  {
    category: "Islands",
    title: "Why Slow Coastlines Are Having a Quiet Renaissance",
    excerpt:
      "A return to villas, boats, local hosts, and days planned around light rather than lists.",
    image: "/images/journal-islands.jpg",
  },
  {
    category: "Wellness",
    title: "High-Altitude Recovery, Designed With Restraint",
    excerpt:
      "Inside the alpine residences and clinical teams shaping the next generation of restorative travel.",
    image: "/images/journal-winter.jpg",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Aurelia understood the difference between privacy and isolation. Every detail was considered, but nothing ever felt staged.",
    attribution: "Aurelia Client, London",
  },
  {
    quote:
      "The itinerary had a rare intelligence to it. Architecture, food, access, and rhythm all felt deeply personal.",
    attribution: "Family Office Principal, New York",
  },
  {
    quote:
      "They built a journey that let us disappear beautifully, while keeping every logistical thread completely handled.",
    attribution: "Aurelia Client, Singapore",
  },
];
