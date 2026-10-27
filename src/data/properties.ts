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
  description: string;
}

export const PROPERTIES: Property[] = [
  {
    id: 'p-1',
    slug: 'prime-office-dwarakanagar-vizag',
    title: 'Grade-A Plug & Play Corporate Office Space',
    dealType: 'both',
    propertyType: 'office',
    city: 'Visakhapatnam',
    microLocation: 'Dwarakanagar (Near Diamond Park)',
    areaSqFt: 3500,
    ratePerSqFt: 48,
    approxTotalPerMonth: 168000,
    featured: true,
    lockInPeriod: '3 Years (Lease) / 11 Months (Rent)',
    depositMonths: 6,
    furnishing: 'Plug & Play',
    tags: ['100% Power Backup', 'Lift Access', 'Manager Cabins', 'Conference Room'],
    description: 'High visibility modern office suitable for IT/ITeS, BFSI, or consulting branches. Dedicated reserved parking and central air-conditioning provisions.'
  },
  {
    id: 'p-2',
    slug: 'high-visibility-retail-showroom-siripuram',
    title: 'Main Road Ground Floor Retail Showroom',
    dealType: 'lease',
    propertyType: 'retail',
    city: 'Visakhapatnam',
    microLocation: 'Siripuram Junction',
    areaSqFt: 2200,
    ratePerSqFt: 110,
    approxTotalPerMonth: 242000,
    featured: true,
    lockInPeriod: '5 Years',
    depositMonths: 9,
    furnishing: 'Warm Shell',
    tags: ['45ft Road Frontage', 'Massive Footfall', 'High Ceiling', 'Glass Facade'],
    description: 'Premier retail frontage right on Siripuram commercial artery. Ideal for apparel flagship stores, electronics, luxury dining, or jewelry retail.'
  },
  {
    id: 'p-3',
    slug: 'nh16-logistics-warehouse-autonagar',
    title: 'High-Ceiling Logistics Warehouse / Industrial Shed',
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
    tags: ['NH-16 Connectivity', '30ft Clear Height', '4 Dock Levelers', 'Trailer Turning Radius'],
    description: 'Heavy vehicle accessible industrial godown facility compliant with logistics, FMCG storage, 3PL distribution, and light assembly requirements.'
  },
  {
    id: 'p-4',
    slug: 'startup-furnished-office-madhurawada',
    title: 'Ready-to-Move Furnished Office Space for Startups',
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
    tags: ['25 Workstations', 'High-speed Fiber', 'Cafeteria in building', 'Easy Lease Terms'],
    description: 'Low-capital startup setup with flexible 11-month rental agreements. Skip heavy security deposits and begin operations immediately.'
  },
  {
    id: 'p-5',
    slug: 'prime-commercial-land-nh16-anandapuram',
    title: 'Open Commercial Plot for Highway Showroom / Yard',
    dealType: 'lease',
    propertyType: 'land',
    city: 'Visakhapatnam',
    microLocation: 'Anandapuram - NH-16 Junction',
    areaSqFt: 43560, // 1 Acre
    ratePerSqFt: 8,
    approxTotalPerMonth: 348480,
    featured: false,
    lockInPeriod: '9 Years',
    depositMonths: 12,
    furnishing: 'Bare Shell',
    tags: ['Corner Plot', 'Highway Facing', 'Heavy Commercial Zoning', 'Compound Wall Ready'],
    description: 'One acre highway commercial plot ideal for automobile dealerships, heavy equipment yards, agro logistics, or container depots.'
  },
  {
    id: 'p-6',
    slug: 'benz-circle-office-space-vijayawada',
    title: 'Corporate Floor in Grade-A Tower',
    dealType: 'both',
    propertyType: 'office',
    city: 'Vijayawada',
    microLocation: 'Benz Circle Commercial Hub',
    areaSqFt: 4800,
    ratePerSqFt: 55,
    approxTotalPerMonth: 264000,
    featured: true,
    lockInPeriod: '3 Years (Lease) / 11 Months (Rent)',
    depositMonths: 6,
    furnishing: 'Warm Shell',
    tags: ['Central Location', 'High Speed Elevators', 'Ample Basement Parking', 'Fire NOC'],
    description: 'Prominent corporate building in Vijayawada core commercial center. Suitable for regional headquarters, NBFCs, or corporate back offices.'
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
  'Dwarakanagar',
  'Siripuram',
  'MVP Colony',
  'Madhurawada',
  'Gajuwaka / Autonagar',
  'Seethammadara',
  'Jagadamba Centre'
];
