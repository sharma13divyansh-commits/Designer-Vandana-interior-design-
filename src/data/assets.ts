import heroLiving from '../assets/images/hero-living.jpg';
import aboutAtelier from '../assets/images/about-atelier.jpg';
import philosophyDetails from '../assets/images/philosophy-details.jpg';
import serviceBedroom from '../assets/images/service-bedroom.jpg';
import serviceKitchen from '../assets/images/service-kitchen.jpg';

export const STUDIO_ASSETS = {
  heroLiving: {
    src: heroLiving,
    alt: 'Double-height luxury living room with warm ivory limewash walls, travertine fireplace, curved bouclé sofa, and champagne brass accents',
  },
  aboutAtelier: {
    src: aboutAtelier,
    alt: 'Refined dining salon and interior atelier with sculptural oak table, travertine credenza, and champagne gold pendant lighting',
  },
  philosophyDetails: {
    src: philosophyDetails,
    alt: 'Deep charcoal honed stone wall meeting fluted walnut paneling with brushed champagne gold architectural hardware',
  },
  serviceBedroom: {
    src: serviceBedroom,
    alt: 'Serene luxury master bedroom suite with upholstered ivory linen headboard, walnut bedside tables, and brushed brass sconces',
  },
  serviceKitchen: {
    src: serviceKitchen,
    alt: 'Bespoke modular luxury kitchen with honed Taj Mahal quartzite island, fluted oak cabinetry, and champagne brass fixtures',
  },
} as const;
