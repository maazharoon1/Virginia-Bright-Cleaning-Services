import { BeforeAfterItem, GalleryItem, ServiceItem, ReviewItem } from '../types';
import logo from '../assets/images/logo.jpg'
import ovenBefore from '../assets/images/ovenbefore.jpg';
import ovenAfter from '../assets/images/ovenafter.jpg';
import stovetopBefore from '../assets/images/cleaningkitchen.jpg';
import stovetopAfter from '../assets/images/kitchencleaningfinished.jpg';
import microwaveBefore from '../assets/images/before.jpg';
import microwaveAfter from '../assets/images/after.jpg';
import wallBefore from '../assets/images/wallcleaningbefore.jpg';
import wallAfter from '../assets/images/wallcleaningafter.jpg';
export const BUSINESS_INFO = {
  name: 'Virginia Bright Cleaning Services',
  tagline: 'Professional Carpet & Deep Cleaning Services in Miami, Florida',
  category: 'Carpet Cleaning & Residential Deep Cleaning',
  location: 'Miami, Florida',
  phone: '+1 804-549-8626',
  phoneFormatted: '+1 (804) 549-8626',
  phoneTel: 'tel:+18045498626',
  whatsappUrl: 'https://wa.me/18045498626?text=Hello%20Virginia%20Bright%20Cleaning%20Services!%20I%20would%20like%20to%20request%20a%20free%20quote%20for%20cleaning%20in%20Miami.',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61572054411181',
  serviceAreas: ['Miami', 'Miami Beach', 'Brickell', 'Coral Gables', 'Coconut Grove', 'Doral', 'Aventura', 'Sunny Isles', 'Kendall'],
};

// Authentic attached images from Virginia Bright Cleaning Services
export const WORK_IMAGES = {
  logo: logo,
  ovenBefore: ovenBefore,
  ovenAfter: ovenAfter,
  stovetopBefore: stovetopBefore,
  stovetopAfter: stovetopAfter,
  microwaveBefore: microwaveBefore,
  microwaveAfter: microwaveAfter,
  wallBefore: wallBefore,
  wallAfter: wallAfter,
};

// Verified Transformation Cases strictly using the real attached photos
export const BEFORE_AFTER_ITEMS: BeforeAfterItem[] = [
  {
    id: 'oven-deep-clean',
    title: 'Oven Glass Door & Interior Cavity Restoration',
    category: 'oven',
    categoryLabel: 'Oven & Range',
    description: 'Heavily baked-on dark brown grease and carbon residue completely covering the oven door glass and bottom heating cavity, thoroughly restored to crystal-clear glass and spotless racks.',
    beforeImg: WORK_IMAGES.ovenBefore,
    afterImg: WORK_IMAGES.ovenAfter,
    highlights: [
      'Removed thick caked-on grease on oven door glass',
      'Spotless interior cavity, wall enamel & heating floor',
      'Polished wire baking racks to shining condition'
    ],
  },
  {
    id: 'stovetop-degreasing',
    title: 'Kitchen Cooktop & Burner Coil Deep Scrub',
    category: 'kitchen',
    categoryLabel: 'Kitchen Stovetop',
    description: 'Active foaming degreasing action across heavily splattered black electric stovetop and countertops, restored to a gleaming gloss-black finish with clean burner coils.',
    beforeImg: WORK_IMAGES.stovetopBefore,
    afterImg: WORK_IMAGES.stovetopAfter,
    highlights: [
      'Intensive deep-foam degreasing treatment across stovetop',
      'Burner coils and drip pans scrubbed clean of burnt residue',
      'Spotless glossy ceramic black range top and granite surrounds'
    ],
  },
  {
    id: 'microwave-sanitization',
    title: 'Microwave Interior Splatters & Turntable Detailing',
    category: 'appliances',
    categoryLabel: 'Appliance Sanitization',
    description: 'Persistent food splatter and grease stains on microwave ceiling vents, back textured wall, and turntable removed, restoring a bright, pristine white, hygienic interior.',
    beforeImg: WORK_IMAGES.microwaveBefore,
    afterImg: WORK_IMAGES.microwaveAfter,
    highlights: [
      'Sanitized top ventilation grille and upper roof splatters',
      'Cleaned diamond textured back interior wall',
      'Sparkling clear glass rotating turntable plate'
    ],
  },
  {
    id: 'wall-trim-detailing',
    title: 'Wall Baseboard & Molding Trim Detailing',
    category: 'walls',
    categoryLabel: 'Walls & Trim',
    description: 'Accumulated dust, grime, and dark scuff marks embedded along interior trim ledges and baseboard grooves thoroughly cleaned to bright crisp white.',
    beforeImg: WORK_IMAGES.wallBefore,
    afterImg: WORK_IMAGES.wallAfter,
    highlights: [
      'Eliminated dust buildup and dark grime from molding groove',
      'Brightened white baseboard paint surfaces',
      'Restored clean wall edges and interior lines'
    ],
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Spotless Oven Interior & Clear Glass Door',
    category: 'appliances',
    categoryLabel: 'Oven Cleaning',
    imageUrl: WORK_IMAGES.ovenAfter,
    caption: 'Crystal-clear glass door and spotless interior enamel following intensive degreasing in Miami.',
    badge: 'Finished Result'
  },
  {
    id: 'g-2',
    title: 'Gloss Black Kitchen Range Top & Burner Coils',
    category: 'kitchen',
    categoryLabel: 'Kitchen Stovetop',
    imageUrl: WORK_IMAGES.stovetopAfter,
    caption: 'High-gloss mirror finish restored to the electric range top, controls, and clean coil burners.',
    badge: 'Finished Result'
  },
  {
    id: 'g-3',
    title: 'Sanitized Microwave Interior & Rotating Glass',
    category: 'appliances',
    categoryLabel: 'Microwave Sanitization',
    imageUrl: WORK_IMAGES.microwaveAfter,
    caption: 'Spotless, bright white interior and sparkling clean turntable plate ready for food prep.',
    badge: 'Finished Result'
  },
  {
    id: 'g-4',
    title: 'Detailed Clean White Wall Baseboard & Ledge',
    category: 'walls',
    categoryLabel: 'Baseboards & Trim',
    imageUrl: WORK_IMAGES.wallAfter,
    caption: 'Detailed wiping and dust elimination along crown molding and interior baseboard ledges.',
    badge: 'Finished Result'
  },
  {
    id: 'g-5',
    title: 'Active Foaming Scrub & Degreasing Process',
    category: 'kitchen',
    categoryLabel: 'Cleaning In Action',
    imageUrl: WORK_IMAGES.stovetopBefore,
    caption: 'Deep-cleaning powerwash foam lifting stubborn grease and cooktop grime during our process.',
    badge: 'Work in Progress'
  },
  {
    id: 'g-6',
    title: 'Heavy Oven Grease & Carbon Buildup',
    category: 'appliances',
    categoryLabel: 'Oven (Before)',
    imageUrl: WORK_IMAGES.ovenBefore,
    caption: 'Oven door glass and interior cavity before deep degreasing treatment.',
    badge: 'Before Treatment'
  },
  {
    id: 'g-7',
    title: 'Microwave Splatters & Stains',
    category: 'appliances',
    categoryLabel: 'Microwave (Before)',
    imageUrl: WORK_IMAGES.microwaveBefore,
    caption: 'Food splatters and baked-on grease inside microwave before detailed sanitization.',
    badge: 'Before Treatment'
  },
  {
    id: 'g-8',
    title: 'Dusty Wall Baseboard Trim',
    category: 'walls',
    categoryLabel: 'Baseboard (Before)',
    imageUrl: WORK_IMAGES.wallBefore,
    caption: 'Grime and accumulated dust along wall trim prior to detail cleaning.',
    badge: 'Before Treatment'
  }
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'carpet-cleaning',
    title: 'Professional Carpet Cleaning',
    tagline: 'Miami, Florida Residential & Commercial Carpets',
    description: 'Give your carpets a fresh, clean look. We lift visible dirt, brighten carpet fibers, and improve the overall feel of carpeted spaces throughout your home or business.',
    benefits: [
      'Refreshes the appearance of high-traffic carpet areas',
      'Removes visible dirt and accumulated grime',
      'Improves the overall look and feel of carpeted rooms',
      'Leaves carpets looking brighter, fresher, and well cared for'
    ],
    idealFor: ['Living rooms & bedrooms', 'Hallways & stairs', 'Rental turnovers', 'Office carpet tiles'],
    imageUrl: WORK_IMAGES.ovenAfter,
    iconName: 'Sparkles'
  },
  {
    id: 'oven-appliance-cleaning',
    title: 'Oven & Heavy Appliance Deep Clean',
    tagline: 'Burnt grease breakdown and spotless glass restoration',
    description: 'Restore your oven, stove, and microwave to a shining, sanitized condition. We tackle baked-on grease, dirty door glass, and grimy racks with dedicated care.',
    benefits: [
      'Crystal-clear view through oven door glass',
      'Removal of stubborn caked grease in ovens and range hoods',
      'Sanitized interior surfaces for food preparation areas',
      'Polished exterior dials, chrome coils, and glass surfaces'
    ],
    idealFor: ['Oven interiors & glass', 'Ceramic & coil stovetops', 'Microwaves', 'Kitchen range hoods'],
    imageUrl: WORK_IMAGES.ovenAfter,
    iconName: 'Flame'
  },
  {
    id: 'residential-deep-cleaning',
    title: 'Residential Deep Cleaning',
    tagline: 'Comprehensive top-to-bottom house cleaning in Miami',
    description: 'Thorough cleaning for kitchens, bathrooms, floors, and living spaces. Perfect for seasonal deep cleans, move-ins, move-outs, or post-event resets.',
    benefits: [
      'Detail scrubbing of countertops, sinks, and backsplashes',
      'Baseboard, trim, and wall surface dust removal',
      'Floor vacuuming, mopping, and edge detailing',
      'Bathroom tile, fixture, and mirror sanitization'
    ],
    idealFor: ['Move-in / Move-out cleaning', 'Spring & deep seasonal cleaning', 'Apartments & single-family homes'],
    imageUrl: WORK_IMAGES.stovetopAfter,
    iconName: 'Home'
  }
];


export const TESTIMONIALS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: '[Customer Review Placeholder]',
    location: 'Miami, FL',
    serviceType: 'Carpet Cleaning',
    rating: 5,
    date: 'Recent Client',
    quote: 'Customer review placeholder — replace with an authentic customer testimonial.',
    isPlaceholder: true
  },
  {
    id: 'rev-2',
    author: '[Customer Review Placeholder]',
    location: 'Brickell / Miami Beach',
    serviceType: 'Oven & Kitchen Deep Clean',
    rating: 5,
    date: 'Recent Client',
    quote: 'Customer review placeholder — replace with an authentic customer testimonial.',
    isPlaceholder: true
  },
  {
    id: 'rev-3',
    author: '[Customer Review Placeholder]',
    location: 'Coral Gables, FL',
    serviceType: 'Residential Deep Clean & Carpets',
    rating: 5,
    date: 'Recent Client',
    quote: 'Customer review placeholder — replace with an authentic customer testimonial.',
    isPlaceholder: true
  }
];

export const FAQS = [
  {
    q: 'What areas in Florida do you service?',
    a: 'We proudly serve Miami, Florida and surrounding communities including Brickell, Miami Beach, Coral Gables, Coconut Grove, Doral, Aventura, and Kendall.'
  },
  {
    q: 'How do I book or request a quote?',
    a: 'You can quickly contact us via WhatsApp at +1 804-549-8626, call us directly at +1 804-549-8626, message us on our Facebook page, or fill out the contact form on this website.'
  },
  {
    q: 'What are the main benefits of professional carpet cleaning?',
    a: 'Professional carpet cleaning refreshes the appearance of carpets, lifts visible dirt and traffic lane wear, enhances the overall brightness of the room, and leaves carpeted spaces feeling cleaner.'
  },
  {
    q: 'Can you clean ovens and kitchen appliances during the same visit?',
    a: 'Yes! In addition to carpet cleaning, we provide specialized oven restoration, stovetop degreasing, microwave sanitization, and full kitchen detailing.'
  }
];
