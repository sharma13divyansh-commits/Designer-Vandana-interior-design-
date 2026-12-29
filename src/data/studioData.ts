import { STUDIO_ASSETS } from './assets';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  focalClass: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-interior-design',
    number: '01',
    title: 'Residential Interior Design',
    description:
      'Holistic residential environments tailored around daily rituals, natural light, and timeless architectural proportion.',
    image: STUDIO_ASSETS.heroLiving.src,
    alt: STUDIO_ASSETS.heroLiving.alt,
    focalClass: 'object-center',
  },
  {
    id: 'luxury-home-interiors',
    number: '02',
    title: 'Luxury Home Interiors',
    description:
      'Elevated private residences crafted with rare natural stones, bespoke millwork, and curated lighting.',
    image: STUDIO_ASSETS.aboutAtelier.src,
    alt: STUDIO_ASSETS.aboutAtelier.alt,
    focalClass: 'object-center',
  },
  {
    id: 'living-room-design',
    number: '03',
    title: 'Living Room Design',
    description:
      'Sculptural seating, warm plaster textures, and balanced sightlines that invite quiet conversation and gathering.',
    image: STUDIO_ASSETS.heroLiving.src,
    alt: 'Luxury living room featuring curved bouclé seating and monolithic travertine hearth',
    focalClass: 'object-left-bottom',
  },
  {
    id: 'bedroom-interiors',
    number: '04',
    title: 'Bedroom Interiors',
    description:
      'Restorative private sanctuaries layered with organic linens, warm walnut joinery, and soft indirect glow.',
    image: STUDIO_ASSETS.serviceBedroom.src,
    alt: STUDIO_ASSETS.serviceBedroom.alt,
    focalClass: 'object-center',
  },
  {
    id: 'modular-kitchen-design',
    number: '05',
    title: 'Modular Kitchen Design',
    description:
      'Precision-engineered culinary spaces uniting honed quartzite surfaces, fluted timber, and concealed storage.',
    image: STUDIO_ASSETS.serviceKitchen.src,
    alt: STUDIO_ASSETS.serviceKitchen.alt,
    focalClass: 'object-center',
  },
  {
    id: 'commercial-interior-design',
    number: '06',
    title: 'Commercial Interior Design',
    description:
      'Distinguished reception lounges, executive suites, and boutique spaces designed to leave a lasting impression.',
    image: STUDIO_ASSETS.philosophyDetails.src,
    alt: 'Architectural charcoal stone and fluted walnut commercial interior detail',
    focalClass: 'object-center',
  },
  {
    id: 'space-planning-styling',
    number: '07',
    title: 'Space Planning & Styling',
    description:
      'Intelligent spatial flow, proportion studies, and final art and object curation for effortless harmony.',
    image: STUDIO_ASSETS.aboutAtelier.src,
    alt: 'Harmonious dining and salon spatial layout with curated materiality',
    focalClass: 'object-top',
  },
  {
    id: 'furniture-material-selection',
    number: '08',
    title: 'Furniture & Material Selection',
    description:
      'Sourcing tactile fabrics, natural travertine, brushed brass hardware, and custom furniture pieces.',
    image: STUDIO_ASSETS.philosophyDetails.src,
    alt: 'Tactile luxury material palette of honed stone, walnut, and brushed champagne brass',
    focalClass: 'object-right',
  },
];

export type PortfolioCategory =
  | 'All'
  | 'Living Spaces'
  | 'Bedrooms'
  | 'Kitchens'
  | 'Materiality';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  caption: string;
  image: string;
  alt: string;
  aspectClass: string;
  spanClass: string;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Living Spaces',
  'Bedrooms',
  'Kitchens',
  'Materiality',
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'ivory-living-salon',
    title: 'The Ivory Hearth Salon',
    category: 'Living Spaces',
    caption: 'Monolithic travertine fireplace, curved bouclé seating, and golden-hour linen drapery.',
    image: STUDIO_ASSETS.heroLiving.src,
    alt: STUDIO_ASSETS.heroLiving.alt,
    aspectClass: 'aspect-[16/10]',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'sculptural-dining-atelier',
    title: 'Warm Oak & Travertine Dining',
    category: 'Living Spaces',
    caption: 'Soft limewash walls paired with solid oak joinery and brushed champagne lighting.',
    image: STUDIO_ASSETS.aboutAtelier.src,
    alt: STUDIO_ASSETS.aboutAtelier.alt,
    aspectClass: 'aspect-[4/5]',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'taj-mahal-kitchen',
    title: 'Honed Quartzite Culinary Island',
    category: 'Kitchens',
    caption: 'Waterfall natural stone island anchored by fluted oak cabinetry and brass fixtures.',
    image: STUDIO_ASSETS.serviceKitchen.src,
    alt: STUDIO_ASSETS.serviceKitchen.alt,
    aspectClass: 'aspect-[4/5]',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'serene-master-suite',
    title: 'Linen & Walnut Master Suite',
    category: 'Bedrooms',
    caption: 'Tailored ivory upholstery, warm timber nightstands, and diffused morning light.',
    image: STUDIO_ASSETS.serviceBedroom.src,
    alt: STUDIO_ASSETS.serviceBedroom.alt,
    aspectClass: 'aspect-[16/10]',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'charcoal-brass-detail',
    title: 'Chiaroscuro Stone & Brass',
    category: 'Materiality',
    caption: 'Deep charcoal honed stone, fluted dark walnut, and architectural cove illumination.',
    image: STUDIO_ASSETS.philosophyDetails.src,
    alt: STUDIO_ASSETS.philosophyDetails.alt,
    aspectClass: 'aspect-[21/9]',
    spanClass: 'md:col-span-12',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    description: "Understand the client's lifestyle, requirements and vision.",
  },
  {
    step: '02',
    title: 'Concept',
    description: 'Develop the design direction, space planning and material concepts.',
  },
  {
    step: '03',
    title: 'Design',
    description: 'Refine layouts, finishes, furniture and design details.',
  },
  {
    step: '04',
    title: 'Deliver',
    description: 'Present the final design and coordinate the agreed project scope.',
  },
];

export interface WhyChoosePillar {
  number: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_PILLARS: WhyChoosePillar[] = [
  {
    number: '01',
    title: 'Personalized Design Approach',
    description:
      'Every residence begins as a blank canvas shaped around how you live, host, and unwind—never a template.',
  },
  {
    number: '02',
    title: 'Attention to Detail',
    description:
      'From shadow-gap reveals to hardware finishes, every millimetre is resolved with architectural discipline.',
  },
  {
    number: '03',
    title: 'Thoughtful Space Planning',
    description:
      'Intuitive circulation, generous proportions, and natural daylighting form the quiet backbone of every room.',
  },
  {
    number: '04',
    title: 'Elegant Material Selection',
    description:
      'Honest, tactile materials—travertine, limewash, warm timber, and brushed brass—that age with grace.',
  },
  {
    number: '05',
    title: 'Beauty & Functionality',
    description:
      'Sculptural poise balanced seamlessly with intelligent storage, ergonomics, and everyday comfort.',
  },
  {
    number: '06',
    title: 'Client-Focused Process',
    description:
      'Clear communication, transparent milestones, and attentive guidance from initial brief to final presentation.',
  },
];
