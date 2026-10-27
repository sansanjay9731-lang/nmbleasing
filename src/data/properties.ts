export interface Property {
  id: string;
  slug: string;
  title: string;
  dealType: 'rent' | 'lease' | 'both';
  propertyType: 'office' | 'retail' | 'warehouse' | 'land';
  city: 'Visakhapatnam' | 'Vijayawada' | 'Rajahmundry' | 'Kakinada' | 'Gajuwaka';
  microLocation: string;
  areaSqFt: number;
  ratePerSqFt: number;
  approxTotalPerMonth: number;
  featured: boolean;
  lockInPeriod?: string;
  depositMonths: number;
  furnishing: 'Furnished' | 'Warm Shell' | 'Bare Shell' | 'Plug & Play';
  tags: string[];
  imageUrl: string;
  description: string;
  highlights: string[];
}

export const PROPERTIES: Property[] = [
  {
    id: 'p-1',
    slug: 'prime-office-dwarakanagar-vizag',
    title: 'Grade-A Plug & Play Corporate Office Floor',
    dealType: 'both',
    propertyType: 'office',
    city: 'Visakhapatnam',
    microLocation: 'Dwarakanagar (Near Diamond Park)',
    areaSqFt: 3500,
    ratePerSqFt: 48,
    approxTotalPerMonth: 168000,
    featured: true,
    lockInPeriod: '3 Yrs (Lease) / 11 Mo (Rent)',
    depositMonths: 6,
    furnishing: 'Plug & Play',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    tags: ['100% DG Backup', 'High Speed Lift', '4 Director Cabins', '40 Workstations'],
    description: 'High visibility modern office floor positioned directly on Dwarakanagar commercial artery. Fully furnished with modular workstations, conference suite, server room, and reserved basement parking.',
    highlights: ['Corner commercial building', 'Main road arterial access', 'Ideal for IT/BFSI/Consultancies', 'Ready to move immediately']
  },
  {
    id: 'p-2',
    slug: 'high-visibility-retail-showroom-siripuram',
    title: 'Flagship Ground Floor Retail Showroom Frontage',
    dealType: 'lease',
    propertyType: 'retail',
    city: 'Visakhapatnam',
    microLocation: 'Siripuram Junction',
    areaSqFt: 2200,
    ratePerSqFt: 110,
    approxTotalPerMonth: 242000,
    featured: true,
    lockInPeriod: '5 to 9 Years',
    depositMonths: 9,
    furnishing: 'Warm Shell',
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
    tags: ['45ft Glass Facade', 'Huge Footfall', 'High Ceiling', 'Valet Parking'],
    description: 'Premier retail space on Siripuram commercial hub. Unmatched pedestrian and vehicular exposure, ideal for jewelry, luxury apparel, consumer tech, or flagship cafes.',
    highlights: ['Unrivaled VIP road visibility', 'Dedicated customer parking', 'Three-phase 50kVA commercial power', 'Long-term corporate lease registered']
  },
  {
    id: 'p-3',
    slug: 'nh16-logistics-warehouse-autonagar',
    title: 'Grade-A Logistics Warehouse & Industrial Godown',
    dealType: 'lease',
    propertyType: 'warehouse',
    city: 'Visakhapatnam',
    microLocation: 'Autonagar / Gajuwaka Belt',
    areaSqFt: 18000,
    ratePerSqFt: 22,
    approxTotalPerMonth: 396000,
    featured: true,
    lockInPeriod: '5 to 9 Years',
    depositMonths: 6,
    furnishing: 'Bare Shell',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    tags: ['NH-16 Direct Access', '30ft Clear Height', '4 Hydraulic Docks', 'FM2 Laser Flooring'],
    description: 'Modern pre-engineered building (PEB) warehouse facility designed for logistics, 3PL distributors, e-commerce regional distribution, and industrial manufacturing.',
    highlights: ['Port and NH-16 proximity', 'Wide turning radius for multi-axle trailers', 'Fire hydrant & sprinkler system installed', '24/7 security perimeter']
  },
  {
    id: 'p-4',
    slug: 'startup-furnished-office-madhurawada',
    title: 'Ready-to-Move Furnished Office Suite for Startups',
    dealType: 'rent',
    propertyType: 'office',
    city: 'Visakhapatnam',
    microLocation: 'Madhurawada IT Corridor',
    areaSqFt: 1200,
    ratePerSqFt: 38,
    approxTotalPerMonth: 45600,
    featured: true,
    lockInPeriod: '11 Months',
    depositMonths: 3,
    furnishing: 'Plug & Play',
    imageUrl: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80',
    tags: ['25 Workstations', 'Fiber Optic Internet', 'Pantry & Lounge', 'Low Capital Outlay'],
    description: 'Turnkey startup office with agile 11-month Leave & License agreement. Skip upfront capital expenditure and start operations within 48 hours.',
    highlights: ['Low deposit requirement (3 months)', 'Walk to Hill No. 3 IT parks', 'Fully air-conditioned', 'Includes reception and meeting room']
  },
  {
    id: 'p-5',
    slug: 'prime-commercial-land-nh16-anandapuram',
    title: 'Commercial Land Parcel on NH-16 Highway Artery',
    dealType: 'lease',
    propertyType: 'land',
    city: 'Visakhapatnam',
    microLocation: 'Anandapuram - NH-16 Junction',
    areaSqFt: 43560,
    ratePerSqFt: 8,
    approxTotalPerMonth: 348480,
    featured: false,
    lockInPeriod: '9 to 15 Years',
    depositMonths: 12,
    furnishing: 'Bare Shell',
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
    tags: ['Highway Facing', '1 Acre Corner Plot', 'Heavy Commercial Zoning', 'Build-to-Suit'],
    description: 'Prime one-acre commercial plot on the expanding northern growth corridor of Visakhapatnam. Suited for auto showrooms, hospital campuses, logistics yards, or educational institutions.',
    highlights: ['200+ ft highway frontage', 'Clean title with single-owner deed', 'All commercial clearances in place', 'Long-term ground lease available']
  },
  {
    id: 'p-6',
    slug: 'benz-circle-office-space-vijayawada',
    title: 'Corporate Tower Commercial Floor Plate',
    dealType: 'both',
    propertyType: 'office',
    city: 'Vijayawada',
    microLocation: 'Benz Circle Commercial Hub',
    areaSqFt: 4800,
    ratePerSqFt: 55,
    approxTotalPerMonth: 264000,
    featured: true,
    lockInPeriod: '3 Yrs (Lease) / 11 Mo (Rent)',
    depositMonths: 6,
    furnishing: 'Warm Shell',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    tags: ['Glass Curtain Wall', '3 High-Speed Lifts', 'Covered Parking', 'Fire NOC Compliant'],
    description: 'Prestigious corporate office space in Vijayawada core financial epicenter. Perfect for regional headquarters, national banks, insurance providers, or fintech enterprises.',
    highlights: ['Unmatched Benz Circle connectivity', '100% power backup with dedicated transformers', 'Grand double-height entrance lobby', 'Flexible floor plate customization']
  }
];

export const CITIES = [
  'Visakhapatnam',
  'Vijayawada',
  'Rajahmundry',
  'Kakinada',
  'Nellore',
  'Srikakulam'
];

export const VIZAG_LOCALITIES = [
  { name: 'Dwarakanagar', type: 'Financial & Corporate Core', count: 35 },
  { name: 'Siripuram', type: 'Premium Retail & VIP Boulevard', count: 22 },
  { name: 'MVP Colony', type: 'Showrooms, Cafes & Healthcare', count: 18 },
  { name: 'Madhurawada', type: 'IT Parks & Tech Hubs', count: 28 },
  { name: 'Gajuwaka / Autonagar', type: 'Heavy Logistics & Industrial Godowns', count: 42 },
  { name: 'Seethammadara', type: 'Boutique Offices & Street Retail', count: 15 },
  { name: 'Jagadamba Centre', type: 'High Footfall Traditional Commercial', count: 20 }
];
