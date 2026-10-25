// Central business configuration. Change the brand name, contact details and
// areas here; every page reads from this file. Contact fields stay null until
// the owner supplies verified details — UI hides anything that is null.
export const brand = {
  name: "TEND Property Services",
  shortName: "TEND",
  tagline: "We take care of it.",
  email: null as string | null,
  phone: null as string | null,
  address: null as string | null,
  socials: [] as { label: string; href: string }[],
};

const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const images = {
  hero: img("1502672260266-1c1ef2d93688", 2000),
  tenancy: img("1484154218962-a197022b5858"),
  office: img("1595846519845-68e298c2edd8"),
};

export type BookingModel = "instant" | "request" | "quote";

export type Service = {
  slug: string;
  name: string;
  short: string;
  intro: string;
  image: string;
  imageAlt: string;
  suitableFor: string[];
  options: { name: string; detail: string }[];
  included: string[];
  excluded: string[];
  pricing: string;
  costFactors: string[];
  bookingModel: BookingModel;
  faqs: { q: string; a: string }[];
};

export const bookingModelLabel: Record<BookingModel, string> = {
  instant: "Book online",
  request: "Request a booking",
  quote: "Quotation first",
};

export const services: Service[] = [
  {
    slug: "cleaning",
    name: "Cleaning",
    short: "Domestic, end-of-tenancy, after-builders, office and short-let cleaning.",
    intro:
      "Thorough, careful cleaning for homes, rentals and workplaces — planned around the property, not a one-size checklist.",
    image: img("1581578731548-c64695cc6952"),
    imageAlt: "Cleaner wiping a window frame in a residential room",
    suitableFor: [
      "Homeowners wanting regular or one-off help",
      "Tenants and landlords preparing for a handover",
      "Properties after renovation work",
      "Small offices and short-let hosts",
    ],
    options: [
      { name: "Domestic cleaning", detail: "Regular or one-off cleans of your home." },
      { name: "End-of-tenancy cleaning", detail: "A deep clean ready for check-out inspection." },
      { name: "After-builders cleaning", detail: "Dust and residue removal after works finish." },
      { name: "Office cleaning", detail: "Workspace cleaning scheduled around your hours." },
      { name: "Airbnb and short-let cleaning", detail: "Turnaround cleans between guests." },
    ],
    included: [
      "Dusting of reachable surfaces",
      "Kitchen surfaces, hob and sink",
      "Bathroom sanitising",
      "Vacuuming and mopping of hard floors",
      "Emptying bins",
    ],
    excluded: [
      "Biohazard or hazardous waste",
      "Work at height requiring specialist access",
      "Removal of heavy rubbish (can be quoted separately)",
    ],
    pricing:
      "Standard domestic cleans are priced by property size and duration. End-of-tenancy and after-builders cleans are quoted after we understand the property.",
    costFactors: [
      "Number of bedrooms and bathrooms",
      "Current condition of the property",
      "Add-ons such as oven or inside-window cleaning",
      "Access and parking",
    ],
    bookingModel: "request",
    faqs: [
      {
        q: "Do I need to supply cleaning products?",
        a: "We'll confirm what's provided when your booking is confirmed. If you prefer particular products, let us know in your request.",
      },
      {
        q: "Do I need to be home?",
        a: "Not necessarily. You can arrange key access in your booking details, and we'll confirm it with you beforehand.",
      },
    ],
  },
  {
    slug: "moving-assistance",
    name: "Moving Assistance",
    short: "Help shifting, loading and handling belongings for a home move.",
    intro:
      "An extra pair of careful hands for moving day — loading, unloading and shifting furniture so the day runs more smoothly.",
    image: img("1600518464441-9154a4dea21b"),
    imageAlt: "Mover carrying a box from a removal van outside a tenement",
    suitableFor: [
      "Flat and house moves within the local area",
      "Moving furniture between rooms or floors",
      "Loading or unloading a hired van",
    ],
    options: [
      { name: "Moving and shifting assistance", detail: "Hands-on help during your move." },
      { name: "Loading and unloading", detail: "Help with a van you've arranged." },
      { name: "Furniture handling", detail: "Careful handling of larger items." },
    ],
    included: [
      "Carrying boxes and furniture",
      "Loading and unloading",
      "Basic placement of furniture in rooms",
    ],
    excluded: [
      "Pianos, safes and specialist items",
      "Packing services unless agreed",
      "Storage",
    ],
    pricing:
      "Every move is different, so moving assistance is quoted after you tell us about the property, the items and access at both ends.",
    costFactors: [
      "Volume of belongings",
      "Stairs, lifts and walking distance to the vehicle",
      "Number of helpers needed",
      "Distance between addresses",
    ],
    bookingModel: "quote",
    faqs: [
      {
        q: "Do you provide a van?",
        a: "Vehicle availability is confirmed in your quotation. Tell us whether you already have transport when you enquire.",
      },
      {
        q: "Can you dismantle furniture?",
        a: "Mention it in your request and we'll confirm whether it can be included in the quotation.",
      },
    ],
  },
  {
    slug: "car-detailing",
    name: "Car Detailing",
    short: "Interior and exterior detailing packages for your vehicle.",
    intro:
      "Detailed interior and exterior care for everyday cars — the kind of clean a quick wash never quite manages.",
    image: img("1607860108855-64acf2078ed9"),
    imageAlt: "Person hand-washing a dark car with foam",
    suitableFor: [
      "Family cars that need a thorough reset",
      "Preparing a car for sale",
      "Regular upkeep of a well-loved vehicle",
    ],
    options: [
      { name: "Interior detailing", detail: "Vacuuming, surfaces, upholstery and glass." },
      { name: "Exterior detailing", detail: "Hand wash, wheels, trims and finish." },
      { name: "Full detail", detail: "Interior and exterior combined." },
    ],
    included: [
      "Hand wash and dry",
      "Wheel and tyre cleaning",
      "Interior vacuum and wipe-down",
      "Interior and exterior glass",
    ],
    excluded: [
      "Paint correction or repairs",
      "Mechanical work",
      "Removal of permanent stains or damage",
    ],
    pricing:
      "Detailing packages are priced by vehicle size and package. We'll confirm the price before the appointment.",
    costFactors: ["Vehicle size", "Package chosen", "Current condition", "Pet hair or heavy soiling"],
    bookingModel: "request",
    faqs: [
      {
        q: "Do you need water or power on site?",
        a: "We'll confirm what's needed for your address when your booking is reviewed.",
      },
    ],
  },
  {
    slug: "garden-maintenance",
    name: "Garden Maintenance",
    short: "Routine upkeep, lawn care and seasonal garden tidying.",
    intro:
      "Keep your garden tidy through the Scottish seasons, with routine visits or a one-off tidy when it needs it.",
    image: img("1416879595882-3373a0480b5b"),
    imageAlt: "Garden trowel and soil on a potting bench",
    suitableFor: [
      "Homeowners short on time",
      "Landlords keeping rentals presentable",
      "Gardens that need a seasonal reset",
    ],
    options: [
      { name: "Routine maintenance", detail: "Regular visits to keep things in order." },
      { name: "Lawn care", detail: "Mowing, edging and tidy-up." },
      { name: "Seasonal tidy", detail: "Spring and autumn clear-ups." },
    ],
    included: ["Lawn mowing and edging", "Weeding beds and borders", "Leaf clearing", "Green waste bagging"],
    excluded: ["Tree surgery", "Landscaping and construction", "Removal of large volumes of waste unless agreed"],
    pricing:
      "Routine maintenance is priced by garden size and visit frequency. One-off tidies are quoted after a description or photos.",
    costFactors: ["Garden size", "Frequency of visits", "Overgrowth level", "Waste removal"],
    bookingModel: "quote",
    faqs: [
      {
        q: "What happens if it rains?",
        a: "If weather makes the work unsafe or impractical, we'll contact you to rearrange.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

// Provisional areas — only `enabled` areas are shown as served.
export const serviceAreas = [
  { name: "Edinburgh", prefixes: ["EH1", "EH2", "EH3", "EH4", "EH5", "EH6", "EH7", "EH8", "EH9", "EH10", "EH11", "EH12", "EH13", "EH14", "EH15", "EH16", "EH17"], enabled: true },
  { name: "Bathgate", prefixes: ["EH47", "EH48"], enabled: true },
  { name: "Livingston", prefixes: ["EH53", "EH54"], enabled: true },
  { name: "Motherwell", prefixes: ["ML1"], enabled: true },
  { name: "Coatbridge", prefixes: ["ML5"], enabled: true },
  { name: "Glasgow", prefixes: ["G1", "G2", "G3", "G4", "G5", "G11", "G12", "G13", "G14", "G20", "G31", "G40", "G41", "G42"], enabled: true },
  { name: "Paisley", prefixes: ["PA1", "PA2", "PA3"], enabled: true },
  { name: "Kilmarnock", prefixes: ["KA1", "KA3"], enabled: true },
];

const UK_POSTCODE = /^([A-Z]{1,2}\d[A-Z\d]?)\s*(\d[A-Z]{2})$/;

export type PostcodeResult =
  | { status: "invalid" }
  | { status: "covered"; area: string; postcode: string }
  | { status: "not-covered"; postcode: string };

export function checkPostcode(input: string): PostcodeResult {
  const clean = input.trim().toUpperCase().replace(/\s+/g, " ");
  const m = clean.replace(" ", "").match(UK_POSTCODE);
  if (!m) return { status: "invalid" };
  const outward = m[1] ?? "";
  const postcode = `${m[1]} ${m[2]}`;
  const area = serviceAreas.find((a) => a.enabled && a.prefixes.includes(outward));
  return area ? { status: "covered", area: area.name, postcode } : { status: "not-covered", postcode };
}

export const generalFaqs = [
  {
    q: "How is pricing worked out?",
    a: "Some services have a standard price based on property or vehicle size. Others, like moving assistance and after-builders cleaning, are quoted first so you know the cost before agreeing to anything.",
  },
  {
    q: "Is my booking confirmed straight away?",
    a: "Booking requests are reviewed and confirmed by our team. You'll be told clearly when a booking is confirmed — until then, it's a request.",
  },
  {
    q: "Which areas do you cover?",
    a: "We're starting across the Central Belt and Ayrshire, including Edinburgh, West Lothian, Lanarkshire, Glasgow and Paisley. Use the postcode checker to see if we cover your address.",
  },
  {
    q: "Can I change or cancel a booking?",
    a: "Yes. Our cancellation policy explains notice periods and how any refunds work.",
  },
  {
    q: "What happens after I request a quotation?",
    a: "We review your details, may ask a follow-up question, then send a quotation you can accept or decline. There's no obligation.",
  },
];

export const mainNav = [
  { to: "/services", label: "Services" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/service-areas", label: "Service areas" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;
