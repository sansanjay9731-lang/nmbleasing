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
  gallery?: string[];
  mapsUrl?: string;
  description: string;
  highlights: string[];
  badge?: string;
  listingCode?: string;
  floor?: string;
  verifiedDate?: string;
}

export const PROPERTIES: Property[] = [
  {
    id: 'p-1',
    slug: 'prime-office-dwarakanagar-vizag',
    listingCode: 'NMB-DWK-OFF-01',
    floor: '2nd Floor',
    verifiedDate: 'November 2026',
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
    badge: 'Exclusive Mandate',
    imageUrl: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85',
    tags: ['100% DG Backup', 'High-Speed Elevators', '4 Executive Cabins', '42 Ergonomic Workstations'],
    description: 'Bespoke corporate floor plate positioned directly on the Dwarakanagar financial artery. Fully integrated acoustic conference suite, server room, cafeteria corner, and 8 dedicated underground car parks.',
    highlights: ['Prime corner building facing 80ft arterial road', 'Walking distance to RTC Complex & Diamond Park', 'Ideal for IT/ITeS, BFSI, Regional Corporate HQs', 'Immediate possession available']
  },
  {
    id: 'p-2',
    slug: 'high-visibility-retail-showroom-siripuram',
    listingCode: 'NMB-SRP-RET-02',
    floor: 'Ground Floor',
    verifiedDate: 'November 2026',
    title: 'Flagship Ground Floor Boulevard Retail Showroom',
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
    badge: 'High Footfall Core',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    tags: ['48ft Ultra-Clear Glass Facade', 'Triple-Height Ceilings', 'Dedicated Customer Valet', '50kVA Power'],
    description: 'Premier retail presence on Visakhapatnam\'s most affluent retail boulevard. Unmatched vehicular sightlines and pedestrian density, ideal for jewelry flagships, designer apparel, premium consumer electronics, or lifestyle dining.',
    highlights: ['Direct VIP Road visibility with unobstructed signage', '12 dedicated customer parking slots', 'Registered long-term lease with fair escalations', 'Zero landlord commission for direct brands']
  },
  {
    id: 'p-3',
    slug: 'nh16-logistics-warehouse-autonagar',
    listingCode: 'NMB-ATN-WHS-03',
    floor: 'Ground PEB Industrial Shed',
    verifiedDate: 'November 2026',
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
    badge: 'NH-16 Corridor',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85',
    tags: ['NH-16 Direct Access', '32ft Clear Eaves Height', '4 Hydraulic Dock Levelers', 'FM2 Laser Screed Floor'],
    description: 'Engineered pre-engineered steel structure (PEB) warehouse compliant with international logistics, regional FMCG fulfillment, cold storage, and 3PL distribution mandates.',
    highlights: ['Port and National Highway connectivity within minutes', 'Dedicated staging yard for 40ft multi-axle trailers', 'Fire hydrant, smoke extraction & NOC certified', '24/7 security checkpoint & driver amenities']
  },
  {
    id: 'p-4',
    slug: 'startup-furnished-office-madhurawada',
    listingCode: 'NMB-MDW-OFF-04',
    floor: '3rd Floor',
    verifiedDate: 'November 2026',
    title: 'Turnkey Furnished IT Suite in Tech Corridor',
    dealType: 'rent',
    propertyType: 'office',
    city: 'Visakhapatnam',
    microLocation: 'Madhurawada IT Corridor',
    areaSqFt: 1200,
    ratePerSqFt: 38,
    approxTotalPerMonth: 45600,
    featured: true,
    lockInPeriod: '11 Months (Agile)',
    depositMonths: 3,
    furnishing: 'Plug & Play',
    badge: 'Ready to Move',
    imageUrl: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=85',
    tags: ['26 Furnished Desks', 'High-Speed Dual Fiber', 'Pantry & Breakout Zone', 'Low Security Deposit'],
    description: 'Agile 11-month Leave & License rental suite designed for fast-scaling software teams, offshore development centers, and branch pilots seeking zero Capex upfront.',
    highlights: ['Just 3 months refundable security deposit', 'Walking distance from Hill No. 3 tech parks', '100% centralized air-conditioning & power backup', 'Move in with laptops within 24 hours']
  },
  {
    id: 'p-5',
    slug: 'boutique-retail-showroom-mvp-colony',
    listingCode: 'NMB-MVP-RET-05',
    floor: 'Ground + Mezzanine',
    verifiedDate: 'November 2026',
    title: 'Modern High-Street Commercial Showroom / Cafe',
    dealType: 'both',
    propertyType: 'retail',
    city: 'Visakhapatnam',
    microLocation: 'MVP Colony Main Sector',
    areaSqFt: 2800,
    ratePerSqFt: 75,
    approxTotalPerMonth: 210000,
    featured: true,
    lockInPeriod: '3 Yrs (Lease) / 11 Mo (Rent)',
    depositMonths: 6,
    furnishing: 'Warm Shell',
    badge: 'Prime Sector',
    imageUrl: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1200&q=85',
    tags: ['Double Glass Elevation', 'Corner Footfall', 'Rooftop Terrace Option', 'Outdoor Display'],
    description: 'Sophisticated commercial property in Vizag\'s premier residential and lifestyle cluster. Outstanding visibility for specialty healthcare clinics, high-end cafes, bridal studios, and boutique banks.',
    highlights: ['High density HNWI demographic catchment', 'Wide front parking apron for client cars', 'Separate water & heavy electricity connections', 'Flexible terms for reputed retail brands']
  },
  {
    id: 'p-6',
    slug: 'benz-circle-office-space-vijayawada',
    listingCode: 'NMB-VJA-OFF-06',
    floor: '4th Floor',
    verifiedDate: 'November 2026',
    title: 'Iconic Corporate Tower Full-Floor Plate',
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
    badge: 'Capital District',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85',
    tags: ['Double-Glazed Curtain Wall', '3 Otis High-Speed Lifts', 'Basement Parking', 'Fire NOC Compliant'],
    description: 'Prestigious corporate landmark tower in Vijayawada\'s primary financial and corporate center. Built for corporate banks, insurance firms, NBFC regional offices, and multinational consulting firms.',
    highlights: ['Direct connection to MG Road & NH-16 junction', 'Grand double-height marble entrance lobby', '100% DG power backup with dedicated transformers', 'Column-free flexible floor layout for custom fit-outs']
  },
  {
    id: 'p-7',
    slug: 'prime-commercial-land-nh16-anandapuram',
    listingCode: 'NMB-AND-LND-07',
    floor: 'Ground Highway Plot',
    verifiedDate: 'November 2026',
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
    badge: 'Highway Frontage',
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85',
    tags: ['200ft Highway Frontage', '1 Acre Corner Plot', 'Heavy Commercial Zoning', 'Build-to-Suit'],
    description: 'Prime one-acre commercial plot on the booming northern growth vector of Greater Visakhapatnam. Perfectly suited for automotive 3S dealerships, hospital campuses, logistics yards, or institutional campuses.',
    highlights: ['Unmatched frontage on golden quadrilateral highway', 'Clear freehold title with single ownership', 'Easy container truck ingress and egress', 'Long-term ground lease options available']
  },
  {
    id: 'p-8',
    slug: 'nad-stilt-g4-building-vizag',
    listingCode: 'NMB-NAD-BLD-08',
    floor: 'Stilt + 4 Floors (Entire Building)',
    verifiedDate: 'November 2026',
    title: 'Standalone Stilt + 4 Storied Commercial Building (12,000 Sq.Ft)',
    dealType: 'lease',
    propertyType: 'office',
    city: 'Visakhapatnam',
    microLocation: 'Near NAD Junction',
    areaSqFt: 12000,
    ratePerSqFt: 0,
    approxTotalPerMonth: 0,
    featured: true,
    lockInPeriod: '36 Months (Negotiable)',
    depositMonths: 6,
    furnishing: 'Bare Shell',
    badge: 'Entire Building',
    imageUrl: '/images/properties/nad-stilt-g4-building/photo-1.jpeg',
    gallery: [
      '/images/properties/nad-stilt-g4-building/photo-1.jpeg',
      '/images/properties/nad-stilt-g4-building/photo-2.jpeg',
      '/images/properties/nad-stilt-g4-building/photo-3.jpeg',
      '/images/properties/nad-stilt-g4-building/photo-4.jpeg',
      '/images/properties/nad-stilt-g4-building/photo-5.jpeg',
      '/images/properties/nad-stilt-g4-building/photo-6.jpeg'
    ],
    tags: ['Stilt + 4 Floors', '12,000 Sq.Ft Entire Building', 'Office or Guest House', 'Near NAD Junction'],
    description: 'Standalone Stilt + 4 storied commercial building offering 12,000 sq.ft of full-building space near NAD Junction, Visakhapatnam. Suitable for corporate office headquarters or company guest house operations.',
    highlights: [
      'Entire Stilt + 4 storied standalone structure (12,000 sq.ft)',
      'Dual-use suitability for corporate office or guest house',
      'Dedicated stilt-level parking and wide road frontage near NAD Junction',
      'Quick connectivity to Visakhapatnam Airport, NH-16, and Naval corridors'
    ]
  },
  {
    id: 'p-9',
    slug: 'muralinagar-main-road-commercial-floors-vizag',
    listingCode: 'NMB-MRN-RET-09',
    floor: 'Upper Ground + 1st Floor',
    verifiedDate: 'November 2026',
    title: 'Main Road Commercial Space (Upper Ground + 1st Floor, 2,700 Sq.Ft)',
    dealType: 'lease',
    propertyType: 'retail',
    city: 'Visakhapatnam',
    microLocation: 'Main Road, Muralinagar',
    areaSqFt: 2700,
    ratePerSqFt: 74,
    approxTotalPerMonth: 200000,
    featured: true,
    lockInPeriod: '36 Months (Negotiable)',
    depositMonths: 6,
    furnishing: 'Warm Shell',
    badge: 'Main Road Frontage',
    mapsUrl: 'https://maps.app.goo.gl/sSh9q7geK95LGDBd6?g_st=ac',
    imageUrl: '/images/properties/muralinagar-main-road-ug-first/photo-1.jpg',
    gallery: [
      '/images/properties/muralinagar-main-road-ug-first/photo-1.jpg',
      '/images/properties/muralinagar-main-road-ug-first/photo-2.jpg',
      '/images/properties/muralinagar-main-road-ug-first/photo-3.jpg',
      '/images/properties/muralinagar-main-road-ug-first/photo-4.jpg',
      '/images/properties/muralinagar-main-road-ug-first/photo-5.jpg',
      '/images/properties/muralinagar-main-road-ug-first/photo-6.jpg',
      '/images/properties/muralinagar-main-road-ug-first/photo-7.jpg',
      '/images/properties/muralinagar-main-road-ug-first/photo-8.jpg',
      '/images/properties/muralinagar-main-road-ug-first/photo-9.jpg'
    ],
    tags: ['Upper Ground + 1st Floor', '2,500 Sq.Ft Carpet', '10 KW 3-Phase', 'Stilt/Cellar Parking'],
    description: 'Prime main-road commercial space spanning Upper Ground + 1st Floor (2,500 sq.ft carpet / 2,700 sq.ft built-up) in Muralinagar, Visakhapatnam. Features 10 ft ceiling height, 2x4 vitrified tile flooring, 10 KW 3-phase power (expandable by landlord), landlord-constructed washrooms, and stilt/cellar car and two-wheeler parking.',
    highlights: [
      'Total 2,700 sq.ft built-up area (2,500 sq.ft carpet) across Upper Ground + 1st Floor at ₹2,00,000/month',
      '10 ft clear ceiling height with 2x4 vitrified tiles and elevator provision',
      '3-phase 10 KW power connection (expandable by landlord on requirement)',
      'Washroom constructed by landlord inside premises + stilt/cellar parking for cars and two-wheelers'
    ]
  },
  {
    id: 'p-10',
    slug: 'ground-floor-office-showroom-vizag',
    listingCode: 'NMB-VZG-OFF-10',
    title: 'Ground Floor Office & Showroom Space (32 ft Frontage)',
    dealType: 'both',
    propertyType: 'office',
    city: 'Visakhapatnam',
    microLocation: 'Main Road Commercial Frontage',
    floor: 'Ground Floor',
    verifiedDate: '2026-11-30',
    areaSqFt: 800,
    ratePerSqFt: 100,
    approxTotalPerMonth: 80000,
    featured: true,
    lockInPeriod: '36 Months (Negotiable)',
    depositMonths: 6,
    furnishing: 'Warm Shell',
    badge: 'Showroom / Office',
    mapsUrl: 'https://share.google/00i966625OBwU08le',
    imageUrl: '/images/properties/vizag-ground-floor-showroom-office/photo-1.jpg',
    gallery: [
      '/images/properties/vizag-ground-floor-showroom-office/photo-1.jpg',
      '/images/properties/vizag-ground-floor-showroom-office/photo-2.jpg',
      '/images/properties/vizag-ground-floor-showroom-office/photo-3.jpg',
      '/images/properties/vizag-ground-floor-showroom-office/photo-4.jpg',
      '/images/properties/vizag-ground-floor-showroom-office/photo-5.jpg',
      '/images/properties/vizag-ground-floor-showroom-office/photo-6.jpg',
      '/images/properties/vizag-ground-floor-showroom-office/photo-7.jpg'
    ],
    tags: ['Ground Floor', '32 ft Frontage', 'Showroom / Office', '3-Phase Power'],
    description: 'High-visibility ground floor commercial space suitable for both corporate office and retail showroom use in Visakhapatnam. Offers 800 sq.ft built-up area (608 sq.ft carpet area) with a wide 32 ft frontage and 19 ft depth, 10 ft ceiling height, 2x2 ivory vitrified tile flooring, adjacent washroom, and 3-phase power (expandable by landlord on requirement).',
    highlights: [
      '800 sq.ft built-up area (608 sq.ft carpet) on Ground Floor at ₹80,000/month',
      'Wide 32 ft frontage x 19 ft depth, ideal for both office and retail showroom',
      '10 ft ceiling height with 2x2 ivory vitrified tile flooring and track lighting provision',
      '3-phase power supply (additional KW load provided by landlord if required) + washroom beside premises'
    ]
  },
  {
    id: 'p-11',
    slug: '27000-sqft-warehouse-godown-gajuwaka-vizag',
    listingCode: 'NMB-VZG-IND-11',
    title: '27,000 Sq.Ft Clear-Span Warehouse & Godown in Gajuwaka',
    dealType: 'both',
    propertyType: 'warehouse',
    city: 'Visakhapatnam',
    microLocation: 'Gajuwaka',
    floor: 'Ground Floor (Clear-Span)',
    verifiedDate: '2026-11-30',
    areaSqFt: 27000,
    ratePerSqFt: 0,
    approxTotalPerMonth: 0,
    featured: true,
    lockInPeriod: '36 Months (Negotiable)',
    depositMonths: 6,
    furnishing: 'Bare Shell',
    badge: '36 ft Center Height',
    mapsUrl: 'https://share.google/sol4aeDGBCcjSjAzK',
    imageUrl: '/images/properties/gajuwaka-27000-warehouse/photo-1.jpg',
    gallery: [
      '/images/properties/gajuwaka-27000-warehouse/photo-1.jpg',
      '/images/properties/gajuwaka-27000-warehouse/photo-2.jpg',
      '/images/properties/gajuwaka-27000-warehouse/photo-3.jpg',
      '/images/properties/gajuwaka-27000-warehouse/photo-4.jpg',
      '/images/properties/gajuwaka-27000-warehouse/photo-5.jpg',
      '/images/properties/gajuwaka-27000-warehouse/photo-6.jpg'
    ],
    tags: ['27,000 Sq.Ft Built-Up', '24,200 Sq.Ft Carpet', '25-36 ft Clear Height', 'Heavy Vehicle Access'],
    description: 'High-clearance bare-shell warehouse and godown facility in Gajuwaka, Visakhapatnam offering 27,000 sq.ft built-up area (24,200 sq.ft carpet area) with 121.6 ft frontage and 199 ft depth. Features heavy-duty cement flooring, 25 ft side height rising to 36 ft at the center, multi-bay roller shutters, available restroom, North-facing building / East-facing premises, and unobstructed heavy vehicle movement along the front and right side.',
    highlights: [
      '27,000 sq.ft built-up area (24,200 sq.ft carpet) with 121.6 ft frontage x 199 ft depth',
      '25 ft eave height and 36 ft center ridge height with heavy-duty cement flooring',
      'Big vehicle access and movement along both front side and right side with multiple roller shutters',
      'North-facing building / East-facing premises with restroom facility available on site'
    ]
  },
  {
    id: 'p-12',
    slug: 'ramnagar-4th-floor-commercial-office-vizag',
    listingCode: 'NMB-VZG-OFF-12',
    title: '2,600 Sq.Ft Top Floor Commercial Office Space in Ramnagar',
    dealType: 'both',
    propertyType: 'office',
    city: 'Visakhapatnam',
    microLocation: 'Ramnagar',
    floor: '4th Floor (Top)',
    verifiedDate: '2026-11-30',
    areaSqFt: 2600,
    ratePerSqFt: 70,
    approxTotalPerMonth: 182000,
    featured: true,
    lockInPeriod: '36 Months (Negotiable)',
    depositMonths: 6,
    furnishing: 'Bare Shell',
    badge: '4th Floor + Lift',
    mapsUrl: 'https://share.google/PoEfSMfvYpTctCN1P',
    imageUrl: '/images/properties/ramnagar-4th-floor-office/photo-1.jpg',
    gallery: [
      '/images/properties/ramnagar-4th-floor-office/photo-1.jpg',
      '/images/properties/ramnagar-4th-floor-office/photo-2.jpg',
      '/images/properties/ramnagar-4th-floor-office/photo-3.jpg',
      '/images/properties/ramnagar-4th-floor-office/photo-4.jpg',
      '/images/properties/ramnagar-4th-floor-office/photo-5.jpg'
    ],
    tags: ['4th Floor (Top)', '2,100 Sq.Ft Carpet', '10-15 kVA Power', 'Lift Available'],
    description: 'Bare-shell 4th floor (top floor) commercial office space in Ramnagar, Visakhapatnam offering 2,600 sq.ft built-up area (2,100 sq.ft carpet area) with 35 ft frontage and 60 ft depth at ₹70/sq.ft. Equipped with elevator access, 10 kVA power supply (expandable by an additional 5 kVA by landlord if required), and washrooms to be constructed by the landlord.',
    highlights: [
      '2,600 sq.ft built-up area (2,100 sq.ft carpet) on 4th Floor (Top) at ₹70/sq.ft (₹1,82,000/month)',
      '35 ft frontage x 60 ft depth bare-shell layout ready for custom office fit-out',
      '10 kVA power connection available (landlord will enhance by 5 kVA extra if required)',
      'Passenger lift available + washrooms will be constructed by the landlord'
    ]
  },
  {
    id: 'p-13',
    slug: 'siripuram-junction-3rd-floor-office-vizag',
    listingCode: 'NMB-VZG-OFF-13',
    title: '3,000 Sq.Ft 3rd Floor Corporate Office Space at Siripuram Junction',
    dealType: 'both',
    propertyType: 'office',
    city: 'Visakhapatnam',
    microLocation: 'Siripuram Junction',
    floor: '3rd Floor',
    verifiedDate: '2026-11-30',
    areaSqFt: 3000,
    ratePerSqFt: 0,
    approxTotalPerMonth: 0,
    featured: true,
    lockInPeriod: '36 Months (Negotiable)',
    depositMonths: 6,
    furnishing: 'Furnished',
    badge: 'Siripuram Junction',
    imageUrl: '/images/properties/siripuram-jn-3rd-floor-office/photo-1.jpg',
    gallery: [
      '/images/properties/siripuram-jn-3rd-floor-office/photo-1.jpg',
      '/images/properties/siripuram-jn-3rd-floor-office/photo-2.jpg'
    ],
    tags: ['3rd Floor', '2,500 Sq.Ft Carpet', '10 ft Ceiling', 'Siripuram Jn'],
    description: 'Prime 3rd floor commercial office space at Siripuram Junction, Visakhapatnam offering 3,000 sq.ft built-up area (2,500 sq.ft carpet area). Features 10 ft ceiling height, 2x2 vitrified tile flooring, dedicated washrooms, and power supply expandable by the landlord if higher load is required.',
    highlights: [
      '3,000 sq.ft built-up area (2,500 sq.ft carpet) on the 3rd Floor at Siripuram Junction',
      '10 ft ceiling height with 2x2 vitrified tile flooring',
      'Dedicated washrooms available on the floor',
      'Power connection available with landlord provision to enhance load on requirement'
    ]
  },
  {
    id: 'p-14',
    slug: 'asilmetta-junction-4th-floor-plug-and-play-office-vizag',
    listingCode: 'NMB-VZG-OFF-14',
    title: '4,000 Sq.Ft Plug & Play Office Space at Asilmetta Junction',
    dealType: 'both',
    propertyType: 'office',
    city: 'Visakhapatnam',
    microLocation: 'Asilmetta Junction',
    floor: '4th Floor',
    verifiedDate: '2026-11-30',
    areaSqFt: 4000,
    ratePerSqFt: 0,
    approxTotalPerMonth: 0,
    featured: true,
    lockInPeriod: '36 Months (Negotiable)',
    depositMonths: 6,
    furnishing: 'Plug & Play',
    badge: 'Plug & Play',
    imageUrl: '/images/properties/asilmetta-jn-4th-floor-office/photo-1.jpg',
    gallery: [
      '/images/properties/asilmetta-jn-4th-floor-office/photo-1.jpg',
      '/images/properties/asilmetta-jn-4th-floor-office/photo-2.jpg',
      '/images/properties/asilmetta-jn-4th-floor-office/photo-3.jpg',
      '/images/properties/asilmetta-jn-4th-floor-office/photo-4.jpg',
      '/images/properties/asilmetta-jn-4th-floor-office/photo-5.jpg'
    ],
    tags: ['4th Floor', 'Plug & Play', '3,500 Sq.Ft Carpet', 'Asilmetta Jn'],
    description: 'Ready-to-occupy 4th floor plug-and-play office space at Asilmetta Junction, Visakhapatnam offering 4,000 sq.ft built-up area (3,500 sq.ft carpet area). Features 10 ft ceiling height, 2x2 vitrified tile flooring, installed workstations, dedicated washrooms, and power supply expandable by the landlord if higher load is required.',
    highlights: [
      '4,000 sq.ft built-up area (3,500 sq.ft carpet) on the 4th Floor at Asilmetta Junction',
      'Plug-and-play configuration suitable for immediate IT, BPO, or corporate operations',
      '10 ft ceiling height with 2x2 vitrified tile flooring and dedicated washrooms',
      'Power supply available with landlord provision to enhance load on requirement'
    ]
  },
  {
    id: 'p-15',
    slug: 'anandapuram-dhorathota-road-1-5-acre-commercial-land-vizag',
    listingCode: 'NMB-VZG-LND-15',
    title: '1.5 Acres (72,000 Sq.Ft) Commercial & Industrial Land on Dhorathota Road, Anandapuram',
    dealType: 'both',
    propertyType: 'land',
    city: 'Visakhapatnam',
    microLocation: 'Anandapuram (Dhorathota Road)',
    floor: 'Open Land Parcel',
    verifiedDate: '2026-11-30',
    areaSqFt: 72000,
    ratePerSqFt: 0,
    approxTotalPerMonth: 0,
    featured: true,
    lockInPeriod: '36 Months (Negotiable)',
    depositMonths: 6,
    furnishing: 'Bare Shell',
    badge: '1.5 Acres | Gated',
    imageUrl: '/images/properties/anandapuram-dhorathota-land/photo-1.jpg',
    gallery: [
      '/images/properties/anandapuram-dhorathota-land/photo-1.jpg',
      '/images/properties/anandapuram-dhorathota-land/photo-2.jpg',
      '/images/properties/anandapuram-dhorathota-land/photo-3.jpg',
      '/images/properties/anandapuram-dhorathota-land/photo-4.jpg',
      '/images/properties/anandapuram-dhorathota-land/photo-5.jpg'
    ],
    tags: ['1.5 Acres (72,000 Sq.Ft)', 'Boundary Wall', 'Big Gate', 'Dhorathota Road'],
    description: '1.5 acres (72,000 sq.ft) commercial and industrial land parcel on Dhorathota Road in Anandapuram, Visakhapatnam. Secured with a full perimeter boundary wall and wide main entry gate, with power connection to be arranged as per tenant requirements. Ideal for open yard storage, logistics fleet parking, stockyard, or built-to-suit warehousing.',
    highlights: [
      '1.5 acres total land area (72,000 sq.ft) on Dhorathota Road, Anandapuram',
      'Full boundary wall and wide heavy-vehicle entry gate already in place',
      'Power supply will be arranged by the landlord as per tenant requirement',
      'Direct blacktop road access suitable for logistics, stockyards, and commercial yards'
    ]
  },
  {
    id: 'p-16',
    slug: 'anandapuram-highway-800-sqyds-commercial-land-vizag',
    listingCode: 'NMB-VZG-LND-16',
    title: '800 Sq.Yds (7,200 Sq.Ft) Highway Commercial Land in Anandapuram',
    dealType: 'both',
    propertyType: 'land',
    city: 'Visakhapatnam',
    microLocation: 'Anandapuram (Highway)',
    floor: 'Open Commercial Land',
    verifiedDate: '2026-11-30',
    areaSqFt: 7200,
    ratePerSqFt: 0,
    approxTotalPerMonth: 0,
    featured: true,
    lockInPeriod: '36 Months (Negotiable)',
    depositMonths: 6,
    furnishing: 'Bare Shell',
    badge: '800 Sq.Yds | Highway',
    imageUrl: '/images/properties/anandapuram-highway-7200-land/photo-1.jpg',
    gallery: [
      '/images/properties/anandapuram-highway-7200-land/photo-1.jpg',
      '/images/properties/anandapuram-highway-7200-land/photo-2.jpg',
      '/images/properties/anandapuram-highway-7200-land/photo-3.jpg',
      '/images/properties/anandapuram-highway-7200-land/photo-4.jpg',
      '/images/properties/anandapuram-highway-7200-land/photo-5.jpg'
    ],
    tags: ['800 Sq.Yds (7,200 Sq.Ft)', 'Boundary Wall', 'Gate Available', 'Highway'],
    description: 'Leveled 800 sq.yds (7,200 sq.ft) commercial land plot on the Anandapuram Highway corridor in Visakhapatnam. Enclosed with a full boundary wall and entry gate, with power supply to be arranged as per tenant requirements. Ideal for commercial showrooms, automobile yards, EV charging stations, or highway retail.',
    highlights: [
      '800 sq.yds total plot area (7,200 sq.ft) along Anandapuram Highway, Visakhapatnam',
      'Full perimeter boundary wall and entry gate already constructed',
      'Power connection will be arranged by the landlord as per requirement',
      'Cleared and leveled plot ready for immediate commercial land lease'
    ]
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
  { name: 'Dwarakanagar', type: 'Financial & Corporate Core', count: 38, image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=600&q=80' },
  { name: 'Siripuram', type: 'Premium Retail & VIP Boulevard', count: 24, image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80' },
  { name: 'MVP Colony', type: 'Showrooms, Cafes & Lifestyle', count: 21, image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=600&q=80' },
  { name: 'Madhurawada', type: 'IT Parks & Tech SEZ Corridors', count: 32, image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&q=80' },
  { name: 'Gajuwaka / Autonagar', type: 'Heavy Logistics & PEB Godowns', count: 46, image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80' },
  { name: 'Seethammadara', type: 'Boutique Offices & Healthcare', count: 17, image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80' },
  { name: 'Jagadamba Centre', type: 'High Density Traditional Commercial', count: 22, image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=600&q=80' }
];

export const TESTIMONIALS = [
  {
    client: 'Sravan Reddy',
    company: 'Apex Logistics & Freight',
    role: 'Managing Director',
    quote: 'NMB Leasing helped us locate and negotiate an 18,000 sq.ft PEB warehouse in Autonagar within 6 days. Their understanding of NH-16 truck turning radiuses and clear title documentation saved us months.',
    deal: '18,000 sq.ft Warehouse Lease',
    location: 'Autonagar, Vizag'
  },
  {
    client: 'Priyanka Challa',
    company: 'Veloce Infotech Labs',
    role: 'Founder & CEO',
    quote: 'As an offshore dev shop, we needed an immediate plug-and-play office without being tied to a 5-year lock-in. NMB arranged a flexible 11-month rental in Dwarakanagar with zero upfront hassle.',
    deal: '35 Workstation Office Rent',
    location: 'Dwarakanagar, Vizag'
  },
  {
    client: 'K. Venkateswara Rao',
    company: 'Sri Venkateswara Commercial Complexes',
    role: 'Commercial Property Owner',
    quote: 'I listed my 3-floor building with NMB. Within 3 weeks they brought verified corporate tenants for all floors with transparent agreement terms. Best commercial real estate advisors in Andhra Pradesh.',
    deal: '12,000 sq.ft Building Fully Tenanted',
    location: 'Siripuram, Vizag'
  }
];
