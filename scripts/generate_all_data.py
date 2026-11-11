import json
import os

# 1. 65 Location Micro-Markets
locations_data = [
    # Greater Visakhapatnam - Prime Urban Core (20)
    ("dwarakanagar-visakhapatnam", "Dwarakanagar", "Visakhapatnam", "Central Business District", "Commercial and financial epicenter of Vizag with Diamond Park, RTC complex, and corporate banking headquarters.", "55 to 80", "75 to 120", "22 to 35", "Diamond Park, RTC Complex, 4th Lane Commercial Belt, Hotel Green Park"),
    ("siripuram-visakhapatnam", "Siripuram", "Visakhapatnam", "Uptown Commercial District", "High-street retail, corporate executive suites, and diplomatic hub hosting premier fashion and luxury brands.", "60 to 88", "80 to 140", "25 to 38", "Siripuram Circle, Dutt Island, VIP Road Junction, VUDA Complex"),
    ("vip-road-visakhapatnam", "VIP Road", "Visakhapatnam", "Luxury Retail Artery", "The premier luxury retail corridor of Coastal AP with gold jewellery showrooms, auto studios, and high-fashion boutiques.", "65 to 95", "90 to 160", "28 to 40", "Pantaloons Junction, Tanishq Building, CBM Compound Link, Tycoon Hotel"),
    ("madhurawada-visakhapatnam", "Madhurawada", "Visakhapatnam", "IT & GCC Growth Corridor", "Rapidly expanding technology corridor anchored by IT SEZs, Hill 2 and 3 tech campuses, and Google-Adani cloud corridors.", "32 to 46", "45 to 70", "18 to 28", "Hill No. 3 IT SEZ, Cricket Stadium, Kommadi Junction, Mithilapuri Vuda Colony"),
    ("rushikonda-visakhapatnam", "Rushikonda", "Visakhapatnam", "Coastal Technology & IT Hill", "Hilltop technology enclave with ocean views hosting tier-1 software developers, global capability centers, and tech incubators.", "35 to 50", "50 to 75", "20 to 30", "Hill No. 2, Rushikonda IT Park, Gitam University Artery, Beach Road"),
    ("gajuwaka-visakhapatnam", "Gajuwaka", "Visakhapatnam", "Industrial Core & Retail Hub", "Heavy industrial commerce, automotive dealerships, and vibrant retail centers serving thousands of public sector employees.", "35 to 55", "50 to 85", "16 to 25", "High School Road, Steel Plant Road, Gajuwaka Junction, Kanithi Road"),
    ("autonagar-visakhapatnam", "Autonagar", "Visakhapatnam", "Heavy Logistics & PEB Hub", "Andhra Pradesh largest industrial logistics estate with heavy vehicle access, container depots, and engineering yards.", "20 to 32", "30 to 45", "16 to 26", "Phase 1 to Phase 6 Belts, 100ft Road, Port Connectivity Road, APIIC Zone"),
    ("mvp-colony-visakhapatnam", "MVP Colony", "Visakhapatnam", "Dense Neighborhood Retail", "Asia largest planned residential layout with high purchasing power footfall, healthcare centers, and boutique offices.", "40 to 65", "60 to 95", "20 to 30", "AS Raja Grounds, Sector 1 to Sector 12, Samata College Road, TTD Temple Road"),
    ("jagadamba-junction-visakhapatnam", "Jagadamba Junction", "Visakhapatnam", "Electronics & High-Footfall Retail", "Historic high-footfall retail corridor renowned for consumer electronics, textiles, and entertainment venues.", "45 to 70", "70 to 125", "22 to 32", "Jagadamba Theatre, South India Shopping Mall, Chitralaya Road, Suryabagh"),
    ("daba-gardens-visakhapatnam", "Daba Gardens", "Visakhapatnam", "Hardware & IT Peripherals", "The computer, hardware, and book distribution hub of North Coastal Andhra Pradesh with dense commercial footfall.", "38 to 60", "55 to 88", "20 to 28", "All India Radio Station, Saraswati Park, Central Telegraph Office, Prakashraopeta"),
    ("asilmetta-visakhapatnam", "Asilmetta", "Visakhapatnam", "Central Transit & Coaching Hub", "Arterial crossroads linking Dwarakanagar to Sampath Vinayaka temple, featuring financial firms and educational centers.", "48 to 72", "65 to 105", "22 to 32", "Sampath Vinayaka Temple Road, Flyover Junction, DRM Office Road"),
    ("seethammadhara-visakhapatnam", "Seethammadhara", "Visakhapatnam", "Corporate Suites & Clinics", "Upscale commercial locality favored by chartered accountants, legal firms, polyclinics, and diagnostic headquarters.", "38 to 60", "50 to 80", "18 to 28", "HB Colony Road, North Extension, Satyam Junction, Gurudwara Link Road"),
    ("akkayyapalem-visakhapatnam", "Akkayyapalem", "Visakhapatnam", "Mid-Town Commercial Strip", "Dense residential-commercial strip along national highway connector with banking branches, labs, and supermarkets.", "32 to 50", "45 to 75", "16 to 25", "Highway 16 Entry, Santhipuram Junction, Port Hospital Road"),
    ("nad-junction-visakhapatnam", "NAD Junction", "Visakhapatnam", "Western Commercial Gateway", "Strategic junction anchored by the NAD flyover connecting airport, naval bases, and industrial zones with high retail footfall.", "35 to 55", "50 to 85", "18 to 26", "NAD Flyover, Airport Road, Gopalapatnam Road, Butchirajupalem"),
    ("pendurthi-visakhapatnam", "Pendurthi", "Visakhapatnam", "Outer Ring Road Logistics Node", "Key junction for freight traffic and warehousing with rail link and direct connection to Kothavalasa and Anandapuram.", "22 to 35", "35 to 55", "14 to 22", "Pendurthi Railway Station, BRTS Corridor, Chodavaram Road, Sontyam Junction"),
    ("anandapuram-visakhapatnam", "Anandapuram", "Visakhapatnam", "Northern Highway Logistics Node", "Interchange connecting NH-16 to Bhogapuram and Araku, hosting heavy vehicle godowns, 3S dealerships, and yards.", "20 to 32", "30 to 50", "14 to 22", "NH-16 Junction, Bheemili Crossroad, Tarluvada Data Center Zone, Sontyam Road"),
    ("tagarapuvalasa-visakhapatnam", "Tagarapuvalasa", "Visakhapatnam", "Bhogapuram Airport Gateway", "Border town along Gosthani river directly benefiting from the 6-lane access highway to Bhogapuram International Airport.", "18 to 30", "28 to 45", "12 to 20", "Gosthani River Bridge, Chittivalasa Mill Belt, NH-16 Commercial Stretch"),
    ("bhogapuram-visakhapatnam", "Bhogapuram", "Visakhapatnam", "Aerotropolis Commercial District", "Epicenter of the new international airport and GMR Aerocity with master-planned aerospace logistics and commercial zones.", "25 to 45", "35 to 65", "16 to 28", "Airport Terminal Gate, GMR Aerocity Zone, NH-16 Aerotropolis Expressway"),
    ("atchutapuram-visakhapatnam", "Atchutapuram", "Visakhapatnam", "PCPIR & Multi-Product SEZ", "Major industrial node housing heavy manufacturing, subsea cable landing stations, and multi-acre export logistics yards.", "18 to 30", "25 to 45", "14 to 22", "APSEZ Corridor, Brandix Apparel City, Rambilli Coastal Zone, Pudimadaka Road"),
    ("parawada-visakhapatnam", "Parawada", "Visakhapatnam", "Pharma City & Cold Storage", "Home to Jawaharlal Nehru Pharma City with high-spec API cold storage facilities, effluent facilities, and industrial warehouses.", "20 to 32", "28 to 48", "16 to 25", "JN Pharma City, NTPC Simhadri Belt, Vennelapalem Junction"),

    # Greater Visakhapatnam - Additional Commercial Nodes (20)
    ("sheela-nagar-visakhapatnam", "Sheela Nagar", "Visakhapatnam", "Airport Highway Commercial", "Prime warehousing and fleet staging area along NH-16 with direct flyover connectivity to Visakhapatnam Port.", "25 to 38", "38 to 60", "16 to 24", "Port Connectivity Flyover, NH-16 Strip, BHPV Crossroad"),
    ("kurmannapalem-visakhapatnam", "Kurmannapalem", "Visakhapatnam", "Steel Plant Commercial Gateway", "Commercial strip adjacent to Visakhapatnam Steel Plant gate with banks, dining franchises, and fleet offices.", "28 to 44", "40 to 65", "15 to 24", "Steel Plant Main Gate, Duvvada Railway Station Road, Vadlapudi Junction"),
    ("muralinagar-visakhapatnam", "Muralinagar", "Visakhapatnam", "Mid-Town Corporate Stretch", "Highway-facing commercial complex with IT consulting branches, coaching institutions, and distribution depots.", "30 to 48", "42 to 70", "16 to 25", "Birla Junction, NGGO Colony, NH-16 Service Road"),
    ("cbm-compound-visakhapatnam", "CBM Compound", "Visakhapatnam", "Financial & Legal Corridor", "Prestigious commercial pocket between VIP Road and Asilmetta with corporate legal consultancies and wealth managers.", "50 to 75", "70 to 110", "22 to 34", "Tycoon Hotel Lane, Gurudwara Road, Circuit House Link"),
    ("waltair-uplands-visakhapatnam", "Waltair Uplands", "Visakhapatnam", "High-End Corporate Suites", "Exclusive colonial neighborhood featuring corporate guest houses, consulates, and boutique executive offices.", "52 to 78", "75 to 115", "24 to 36", "Siripuram Towers Road, Waltair Club Belt, Century Club Road"),
    ("ramnagar-visakhapatnam", "Ramnagar", "Visakhapatnam", "Healthcare & Legal District", "Vizag prime medical district with large corporate hospitals, clinical laboratories, and healthcare consulting suites.", "42 to 68", "60 to 95", "20 to 30", "Apollo Hospital Road, Lions Club, Collectorate Link Road"),
    ("lawsons-bay-colony-visakhapatnam", "Lawsons Bay Colony", "Visakhapatnam", "Coastal Boutique & Hospitality", "Beachfront commercial corridor popular for cafes, corporate lounges, architectural firms, and wellness centers.", "45 to 70", "65 to 105", "22 to 32", "Beach Road Promenade, Shanti Ashram Road, Pedda Waltair Link"),
    ("kancharapalem-visakhapatnam", "Kancharapalem", "Visakhapatnam", "Railway Logistics & Wholesale", "Dense commercial belt adjacent to railway freight lines with hardware stores, timber yards, and wholesale depots.", "26 to 40", "38 to 60", "15 to 22", "Railway Overhead Bridge, Urvasi Junction, Gavara Kancharapalem"),
    ("marripalem-visakhapatnam", "Marripalem", "Visakhapatnam", "VUDA Layout Commercial", "Mixed commercial hub hosting railway administrative offices, regional distribution facilities, and consumer shops.", "28 to 42", "40 to 65", "15 to 22", "VUDA Layout Commercial Complex, NAD Link Road, Post Office Road"),
    ("gopalapatnam-visakhapatnam", "Gopalapatnam", "Visakhapatnam", "Western Suburb Commercial", "High-traffic commercial street linking the airport to Simhachalam with hardware stores, banks, and daily retail.", "26 to 40", "38 to 62", "14 to 20", "Petrol Bunk Junction, Railway Station Road, Simhachalam Foothills"),
    ("simhachalam-visakhapatnam", "Simhachalam", "Visakhapatnam", "Pilgrim Economy & Retail", "Commercial zone supporting religious tourism, guest houses, commercial parking spaces, and retail shops.", "22 to 35", "35 to 55", "13 to 18", "Bus Terminal, Hill Road, BRTS Route, Adavivaram Crossroad"),
    ("gambheeram-visakhapatnam", "Gambheeram", "Visakhapatnam", "Higher Education & SEZ Belt", "Home to IIM Visakhapatnam permanent campus and Anandapuram highway tech extensions with institutional space demand.", "20 to 32", "30 to 48", "14 to 22", "IIM Visakhapatnam Campus, Gambheeram Reservoir, IT Park Layout"),
    ("boyapalem-visakhapatnam", "Boyapalem", "Visakhapatnam", "NH-16 Growth Node", "Emerging highway belt between Madhurawada and Anandapuram hosting commercial showrooms and auto yards.", "22 to 34", "32 to 50", "14 to 22", "Boyapalem Flyover, NH-16 Stretch, Swarnandhra Complex"),
    ("kommadi-visakhapatnam", "Kommadi", "Visakhapatnam", "Education & IT Corridor", "Rapidly growing junction along NH-16 connecting colleges, IT employees, and mid-size retail stores.", "25 to 38", "36 to 58", "15 to 24", "Chaitanya College Junction, Kommadi Road, Madhurawada Boundary"),
    ("yendada-visakhapatnam", "Yendada", "Visakhapatnam", "Mid-Town Coastal Commercial", "Strategic bridge between Siripuram and Madhurawada along Beach Road with corporate clinics and boutique offices.", "35 to 52", "48 to 78", "18 to 26", "GITAM University Gate 2, Sagar Nagar Link, Law College Road"),
    ("peda-waltair-visakhapatnam", "Peda Waltair", "Visakhapatnam", "University Belt Commercial", "Commercial strip serving Andhra University campus, residential layouts, and healthcare establishments.", "32 to 48", "45 to 70", "17 to 25", "Andhra University Out-Gate, Chinnawaltair Main Road, Polyclinic Road"),
    ("bheemunipatnam-visakhapatnam", "Bheemunipatnam", "Visakhapatnam", "Heritage Coastal Commercial", "Historic coastal town and tourism gateway experiencing commercial growth driven by beach road expansions.", "20 to 32", "30 to 50", "12 to 18", "Bheemili Beach Promenade, Dutch Cemetery Road, Anandapuram Link"),
    ("duvvada-visakhapatnam", "Duvvada", "Visakhapatnam", "Railway Logistics Hub", "Major railway junction with direct freight links, container storage depots, and employee residential colonies.", "24 to 36", "35 to 55", "14 to 22", "Duvvada Railway Station, VSEZ North Gate, Steel Plant Bypass"),
    ("anakapalle-visakhapatnam", "Anakapalle", "Visakhapatnam", "Regional Agro-Trade & Highway", "The agricultural commerce capital of North Coastal AP renowned for jaggery trade, logistics yards, and retail.", "22 to 35", "35 to 58", "12 to 20", "Jaggery Market Yard, NH-16 Bypass, Ring Road Junction"),
    ("steel-plant-township-visakhapatnam", "Steel Plant Township", "Visakhapatnam", "Planned Public Sector Hub", "Green planned township with commercial shopping complexes, bank branches, and service centers.", "25 to 38", "38 to 60", "14 to 22", "Sector 1 to Sector 10 Shopping Complexes, Ukkunagaram Club Road"),

    # Vijayawada & Amaravati Growth Nodes (15)
    ("benz-circle-vijayawada", "Benz Circle", "Vijayawada", "Financial & Commercial Heart", "The pre-eminent commercial crossroads of Coastal AP with corporate headquarters, luxury malls, and banks.", "55 to 85", "85 to 150", "22 to 35", "MVR Mall, DV Manor Hotel, Ring Road Junction, Trendset Mall"),
    ("mg-road-vijayawada", "MG Road", "Vijayawada", "High-Street Retail Boulevard", "Prestigious 4km commercial thoroughfare lined with multi-brand retail outlets, textile flagships, and gold souks.", "50 to 80", "80 to 140", "22 to 32", "PVP Square, Sub-Collector Office, Besant Road Link, Raghavaiah Park"),
    ("governorpet-vijayawada", "Governorpet", "Vijayawada", "Wholesale & Electronics Hub", "Centuries-old trading center for wholesale electronics, stationery, apparel, and hardware supplies.", "40 to 65", "65 to 110", "18 to 28", "Museum Road, Prakasam Road, Gandhi Nagar Link, Eluru Road"),
    ("autonagar-vijayawada", "Auto Nagar Vijayawada", "Vijayawada", "Industrial & Automobile Hub", "Asia largest automobile repair and PEB fabrication estate with extensive heavy vehicle logistics facilities.", "25 to 38", "38 to 60", "16 to 25", "100ft Road, Kanuru Road Junction, Industrial Estate Gate"),
    ("gunadala-vijayawada", "Gunadala", "Vijayawada", "North Eastern Commercial Belt", "High-traffic commercial belt on Eluru road with healthcare institutions, banks, and consumer showrooms.", "32 to 50", "48 to 75", "16 to 24", "Mary Matha Shrine, Eluru Road Flyover, ESI Hospital Link"),
    ("gannavaram-airport-belt", "Gannavaram", "Vijayawada", "Airport & IT Corridor", "Rapidly expanding aerotropolis corridor hosting Vijayawada Airport, Medha IT Park, and logistics yards.", "28 to 45", "40 to 68", "16 to 26", "Vijayawada International Airport, Medha Tech Park, NH-16 Expressway"),
    ("enikepadu-vijayawada", "Enikepadu", "Vijayawada", "Highway Commercial Corridor", "NH-16 frontage corridor with heavy automotive 3S dealerships, logistics depots, and commercial complexes.", "30 to 48", "45 to 72", "16 to 25", "Ramavarappadu Ring, NH-16 Stretch, Prasadampadu Link"),
    ("gollapudi-vijayawada", "Gollapudi", "Vijayawada", "Western Wholesale Wholesale Market", "The wholesale grains, agro-produce, and FMCG logistics gateway linking Vijayawada to Hyderabad on NH-65.", "25 to 40", "38 to 62", "15 to 22", "Wholesale Market Yard, NH-65 Bypass, Bhavanipuram Link"),
    ("bhavanipuram-vijayawada", "Bhavanipuram", "Vijayawada", "Transit & Commercial Strip", "Riverfront commercial node along Krishna river with bus complexes, hotel properties, and hardware retail.", "30 to 46", "42 to 70", "15 to 24", "Punnami Ghat, Swathi Theatre Junction, RTC Workshop Road"),
    ("one-town-vijayawada", "One Town", "Vijayawada", "Heritage Trading District", "Historic market district surrounding Kanaka Durga temple with gold trading, brassware, and wholesale textiles.", "38 to 60", "60 to 105", "18 to 26", "Brahmin Street, Kaleswara Rao Market, Durga Ghat Road"),
    ("labbipet-vijayawada", "Labbipet", "Vijayawada", "Prime Urban Commercial", "Centrally located commercial sector with corporate banking suites, polyclinics, and high-end fashion stores.", "48 to 75", "70 to 120", "20 to 30", "Modern Supermarket Lane, MG Road Link, All India Radio"),
    ("suryaraopet-vijayawada", "Suryaraopet", "Vijayawada", "Legal & Medical District", "Dense commercial layout with regional courts, judicial chambers, diagnostic centers, and pharmacies.", "40 to 65", "60 to 95", "18 to 28", "Governorpet Boundary, Court Complex, Karl Marx Road"),
    ("patamata-vijayawada", "Patamata", "Vijayawada", "High-Density Residential-Commercial", "Affluent commercial belt along Pantakaluva road with apparel boutiques, tuition academies, and food brands.", "35 to 55", "52 to 85", "16 to 25", "Pantakaluva Road, High School Road, Benz Circle Link"),
    ("kankipadu-vijayawada", "Kankipadu", "Vijayawada", "Agro-Logistics & Highway Node", "Emerging commercial belt on Machilipatnam highway hosting warehouses, cold rooms, and machinery depots.", "18 to 30", "28 to 45", "13 to 20", "Machilipatnam Highway, Penamaluru Link, Market Yard"),
    ("ibrahimpatnam-vijayawada", "Ibrahimpatnam", "Vijayawada", "Power & River Gateway", "Strategic junction of NH-65 and NH-30 hosting Dr NTTPS power complex and freight parking areas.", "20 to 32", "30 to 50", "14 to 22", "Ferry Ghat, Ring Road Junction, NTTPS Gate"),

    # Regional Growth Centers Across AP (10)
    ("kakinada-port-road", "Kakinada Port Road", "Kakinada", "Deep-Water Port & SEZ", "Major deep-water port logistics corridor handling agro-exports, fertilizer bulk freight, and supply bases.", "25 to 40", "38 to 65", "15 to 24", "Kakinada Deep Water Port, ADB Road, Port Railway Siding"),
    ("kakinada-main-road", "Kakinada Main Road", "Kakinada", "High-Street Retail District", "Prime retail street of East Godavari with jewellery flagships, department stores, and banks.", "40 to 65", "65 to 110", "18 to 28", "Surya Rao Peta, Cinema Road Junction, Jagannaickpur Bridge"),
    ("rajahmundry-danavaipeta", "Rajahmundry Danavaipeta", "Rajahmundry", "Central Business Hub", "Corporate commercial center of Rajahmundry with financial consulting desks, hotels, and retail stores.", "35 to 55", "50 to 85", "16 to 25", "Danavaipeta Main Road, Kotipalli Bus Stand, Kambala Tank"),
    ("rajahmundry-main-road", "Rajahmundry Main Road", "Rajahmundry", "Textile & Gold Market", "One of South India oldest and largest textile and gold trading streets with exceptional footfall.", "45 to 70", "70 to 125", "18 to 28", "Syama Mini Market, Godavari Bund Road, Fort Gate"),
    ("guntur-brodipet", "Guntur Brodipet", "Guntur", "Commercial & Educational Hub", "The premier commercial area of Guntur with corporate banking branches, educational academies, and retail.", "40 to 65", "60 to 100", "17 to 26", "Arundelpet Link, Railway Station Road, Main Commercial Street"),
    ("guntur-arundelpet", "Guntur Arundelpet", "Guntur", "Corporate Office Belt", "Centrally located commercial sector with legal chambers, insurance headquarters, and showrooms.", "38 to 60", "55 to 90", "16 to 25", "Collectorate Road, Hindu College Link, Naaz Centre"),
    ("vizianagaram-cantonment", "Vizianagaram Cantonment", "Vizianagaram", "North AP Transit & Commerce", "Commercial corridor linking North Coastal AP with agricultural mandis, banks, and retail shops.", "25 to 40", "35 to 60", "13 to 20", "Railway Station Road, RTC Complex, Collectorate Link"),
    ("srikakulam-day-night-junction", "Srikakulam Day & Night", "Srikakulam", "Highway Commercial Gate", "The bustling commercial crossroad of Srikakulam connecting NH-16 to the city center with shops and banks.", "22 to 36", "32 to 55", "12 to 18", "Seven Road Junction, Palakonda Road, RTC Complex"),
    ("tirupati-renigunta-road", "Tirupati Renigunta Road", "Tirupati", "Airport & Industrial Corridor", "Major commercial artery connecting Tirupati city to airport and electronic manufacturing clusters.", "35 to 55", "55 to 90", "16 to 26", "Tirupati Airport Road, Electronic SEZ, Ramanuja Circle"),
    ("eluru-fire-station-road", "Eluru Fire Station Road", "Eluru", "West Godavari District Hub", "The administrative and commercial center of Eluru with retail showrooms, banks, and offices.", "25 to 40", "38 to 62", "14 to 22", "RR Pet, Court Complex, Sanivarapupeta Link")
]

# Generate src/data/locations.ts
out_loc = """export interface LocationHub {
  slug: string;
  name: string;
  city: string;
  zone: string;
  tagline: string;
  officeRent: string;
  retailRent: string;
  warehouseRent: string;
  landmarks: string;
  overview: string;
  faqs: { question: string; answer: string; }[];
}

export const LOCATIONS: LocationHub[] = [
"""

for slug, name, city, zone, overview, off, ret, wh, landmarks in locations_data:
    q1 = f"What is the average commercial office rent in {name}, {city}?"
    a1 = f"In {name}, Grade-A commercial office space ranges from ₹{off} per sq.ft per month for bare shell, and ₹45 to ₹70 per sq.ft for furnished plug-and-play setups."
    q2 = f"What are the retail showroom rental rates in {name}?"
    a2 = f"High-street retail showrooms and ground floor commercial shops in {name} typically lease between ₹{ret} per sq.ft per month, depending on frontage, footfall, and road width."
    q3 = f"How can businesses find verified commercial space in {name}?"
    a3 = f"NMB Leasing Solutions maintains verified direct listings in {name} with clear commercial titles, sanctioned GVMC or municipal plans, and dedicated parking allocations. Contact our desk at +91 79896 97898 for site inspections."

    out_loc += f"""  {{
    slug: {json.dumps(slug)},
    name: {json.dumps(name)},
    city: {json.dumps(city)},
    zone: {json.dumps(zone)},
    tagline: {json.dumps(overview)},
    officeRent: {json.dumps(off)},
    retailRent: {json.dumps(ret)},
    warehouseRent: {json.dumps(wh)},
    landmarks: {json.dumps(landmarks)},
    overview: {json.dumps(overview)},
    faqs: [
      {{ question: {json.dumps(q1)}, answer: {json.dumps(a1)} }},
      {{ question: {json.dumps(q2)}, answer: {json.dumps(a2)} }},
      {{ question: {json.dumps(q3)}, answer: {json.dumps(a3)} }}
    ]
  }},
"""
out_loc += "];\n"

with open("nmb-leasing/src/data/locations.ts", "w") as f:
    f.write(out_loc)

print(f"Generated src/data/locations.ts successfully with {len(locations_data)} micro-markets.")

# 2. 105 Commercial Space Landing Pages
# Combinations of high intent categories across selected locations
categories = [
    ("office-space-for-rent", "Office Space for Rent", "Grade-A corporate office space, executive cabins, and open workstations", "Office"),
    ("plug-and-play-office-for-rent", "Plug and Play Office for Rent", "Fully furnished turnkey commercial office space with workstations, DG backup, and meeting rooms", "Office"),
    ("retail-showroom-for-rent", "Retail Showroom for Rent", "Prime ground-floor high-street retail showroom with wide glass frontage and heavy consumer footfall", "Retail"),
    ("commercial-shop-for-rent", "Commercial Shop for Rent", "High-visibility neighborhood retail shop with verified municipal trade license clearances", "Retail"),
    ("warehouse-for-lease", "Warehouse for Lease", "Modern logistics warehouse and distribution godown with high bay clearance and container access", "Warehouse"),
    ("peb-industrial-shed-for-lease", "PEB Industrial Shed for Lease", "Pre-Engineered Building industrial shed with 100-percent power backup, crane provision, and wide column spacing", "Industrial"),
    ("commercial-building-for-lease", "Commercial Building for Lease", "Standalone G+3 or G+4 commercial building ideal for corporate headquarters, banks, hospitals, and educational institutes", "Building"),
    ("commercial-land-for-lease", "Commercial Land for Lease", "Highway commercial plot with arterial frontage suitable for automobile 3S dealerships, logistics yards, and fuel stations", "Land")
]

# Pick prime locations for each category
category_locations = {
    "office-space-for-rent": [
        "dwarakanagar", "siripuram", "madhurawada", "rushikonda", "vip-road", "gajuwaka", "mvp-colony",
        "seethammadhara", "asilmetta", "akkayyapalem", "cbm-compound", "waltair-uplands", "ramnagar",
        "muralinagar", "nad-junction", "benz-circle", "mg-road", "governorpet", "labbipet", "gannavaram"
    ],
    "plug-and-play-office-for-rent": [
        "dwarakanagar", "siripuram", "madhurawada", "rushikonda", "vip-road", "mvp-colony",
        "seethammadhara", "asilmetta", "cbm-compound", "waltair-uplands", "benz-circle", "mg-road",
        "gannavaram", "labbipet", "gajuwaka"
    ],
    "retail-showroom-for-rent": [
        "vip-road", "siripuram", "dwarakanagar", "jagadamba-junction", "mvp-colony", "gajuwaka",
        "asilmetta", "akkayyapalem", "nad-junction", "seethammadhara", "benz-circle", "mg-road",
        "governorpet", "patamata", "kakinada-main-road", "rajahmundry-main-road", "guntur-brodipet"
    ],
    "commercial-shop-for-rent": [
        "dwarakanagar", "mvp-colony", "jagadamba-junction", "daba-gardens", "gajuwaka", "akkayyapalem",
        "seethammadhara", "gopalapatnam", "marripalem", "kancharapalem", "kurmannapalem", "one-town",
        "governorpet", "patamata", "rajahmundry-main-road"
    ],
    "warehouse-for-lease": [
        "autonagar", "gajuwaka", "sheela-nagar", "pendurthi", "anandapuram", "tagarapuvalasa",
        "bhogapuram", "atchutapuram", "parawada", "kurmannapalem", "autonagar-vijayawada",
        "gannavaram", "enikepadu", "gollapudi", "kankipadu", "kakinada-port-road"
    ],
    "peb-industrial-shed-for-lease": [
        "autonagar", "gajuwaka", "atchutapuram", "parawada", "anandapuram", "pendurthi",
        "autonagar-vijayawada", "enikepadu", "kakinada-port-road", "tirupati-renigunta-road"
    ],
    "commercial-building-for-lease": [
        "dwarakanagar", "siripuram", "madhurawada", "gajuwaka", "mvp-colony", "seethammadhara",
        "asilmetta", "ramnagar", "benz-circle", "mg-road", "guntur-brodipet", "kakinada-main-road"
    ],
    "commercial-land-for-lease": [
        "anandapuram", "tagarapuvalasa", "bhogapuram", "atchutapuram", "sheela-nagar",
        "enikepadu", "gannavaram", "kankipadu", "ibrahimpatnam", "tirupati-renigunta-road"
    ]
}

# Mapping short location name to clean display name
loc_display = {
    "dwarakanagar": ("Dwarakanagar", "Visakhapatnam", "55 to 80", "75 to 120"),
    "siripuram": ("Siripuram", "Visakhapatnam", "60 to 88", "80 to 140"),
    "madhurawada": ("Madhurawada", "Visakhapatnam", "32 to 46", "45 to 70"),
    "rushikonda": ("Rushikonda", "Visakhapatnam", "35 to 50", "50 to 75"),
    "vip-road": ("VIP Road", "Visakhapatnam", "65 to 95", "90 to 160"),
    "gajuwaka": ("Gajuwaka", "Visakhapatnam", "35 to 55", "50 to 85"),
    "mvp-colony": ("MVP Colony", "Visakhapatnam", "40 to 65", "60 to 95"),
    "seethammadhara": ("Seethammadhara", "Visakhapatnam", "38 to 60", "50 to 80"),
    "asilmetta": ("Asilmetta", "Visakhapatnam", "48 to 72", "65 to 105"),
    "akkayyapalem": ("Akkayyapalem", "Visakhapatnam", "32 to 50", "45 to 75"),
    "cbm-compound": ("CBM Compound", "Visakhapatnam", "50 to 75", "70 to 110"),
    "waltair-uplands": ("Waltair Uplands", "Visakhapatnam", "52 to 78", "75 to 115"),
    "ramnagar": ("Ramnagar", "Visakhapatnam", "42 to 68", "60 to 95"),
    "muralinagar": ("Muralinagar", "Visakhapatnam", "30 to 48", "42 to 70"),
    "nad-junction": ("NAD Junction", "Visakhapatnam", "35 to 55", "50 to 85"),
    "jagadamba-junction": ("Jagadamba Junction", "Visakhapatnam", "45 to 70", "70 to 125"),
    "daba-gardens": ("Daba Gardens", "Visakhapatnam", "38 to 60", "55 to 88"),
    "gopalapatnam": ("Gopalapatnam", "Visakhapatnam", "26 to 40", "38 to 62"),
    "marripalem": ("Marripalem", "Visakhapatnam", "28 to 42", "40 to 65"),
    "kancharapalem": ("Kancharapalem", "Visakhapatnam", "26 to 40", "38 to 60"),
    "kurmannapalem": ("Kurmannapalem", "Visakhapatnam", "28 to 44", "40 to 65"),
    "autonagar": ("Autonagar", "Visakhapatnam", "20 to 32", "16 to 26"),
    "sheela-nagar": ("Sheela Nagar", "Visakhapatnam", "25 to 38", "16 to 24"),
    "pendurthi": ("Pendurthi", "Visakhapatnam", "22 to 35", "14 to 22"),
    "anandapuram": ("Anandapuram", "Visakhapatnam", "20 to 32", "14 to 22"),
    "tagarapuvalasa": ("Tagarapuvalasa", "Visakhapatnam", "18 to 30", "12 to 20"),
    "bhogapuram": ("Bhogapuram", "Visakhapatnam", "25 to 45", "16 to 28"),
    "atchutapuram": ("Atchutapuram", "Visakhapatnam", "18 to 30", "14 to 22"),
    "parawada": ("Parawada", "Visakhapatnam", "20 to 32", "16 to 25"),
    "benz-circle": ("Benz Circle", "Vijayawada", "55 to 85", "85 to 150"),
    "mg-road": ("MG Road", "Vijayawada", "50 to 80", "80 to 140"),
    "governorpet": ("Governorpet", "Vijayawada", "40 to 65", "65 to 110"),
    "labbipet": ("Labbipet", "Vijayawada", "48 to 75", "70 to 120"),
    "gannavaram": ("Gannavaram", "Vijayawada", "28 to 45", "16 to 26"),
    "patamata": ("Patamata", "Vijayawada", "35 to 55", "52 to 85"),
    "one-town": ("One Town", "Vijayawada", "38 to 60", "60 to 105"),
    "autonagar-vijayawada": ("Auto Nagar Vijayawada", "Vijayawada", "25 to 38", "16 to 25"),
    "enikepadu": ("Enikepadu", "Vijayawada", "30 to 48", "16 to 25"),
    "gollapudi": ("Gollapudi", "Vijayawada", "25 to 40", "15 to 22"),
    "kankipadu": ("Kankipadu", "Vijayawada", "18 to 30", "13 to 20"),
    "ibrahimpatnam": ("Ibrahimpatnam", "Vijayawada", "20 to 32", "14 to 22"),
    "kakinada-port-road": ("Kakinada Port Road", "Kakinada", "25 to 40", "15 to 24"),
    "kakinada-main-road": ("Kakinada Main Road", "Kakinada", "40 to 65", "65 to 110"),
    "rajahmundry-danavaipeta": ("Rajahmundry Danavaipeta", "Rajahmundry", "35 to 55", "50 to 85"),
    "rajahmundry-main-road": ("Rajahmundry Main Road", "Rajahmundry", "45 to 70", "70 to 125"),
    "guntur-brodipet": ("Guntur Brodipet", "Guntur", "40 to 65", "60 to 100"),
    "tirupati-renigunta-road": ("Tirupati Renigunta Road", "Tirupati", "35 to 55", "16 to 26")
}

spaces_list = []
for cat_slug, cat_title, cat_desc, asset_type in categories:
    loc_keys = category_locations.get(cat_slug, [])
    for loc_key in loc_keys:
        loc_info = loc_display.get(loc_key, (loc_key.title(), "Andhra Pradesh", "35 to 60", "50 to 80"))
        loc_name, city_name, off_rate, alt_rate = loc_info
        
        page_slug = f"{cat_slug}-in-{loc_key}"
        page_title = f"{cat_title} in {loc_name}, {city_name}"
        meta_title = f"{cat_title} in {loc_name}, {city_name} | NMB Leasing"
        meta_desc = f"Verified {cat_title.lower()} in {loc_name}, {city_name}. Rates starting ₹{off_rate} per sq.ft. Clear titles, 100% DG backup, dedicated parking. Direct leasing desk."
        
        rate_str = f"₹{off_rate} per sq.ft" if asset_type == "Office" else f"₹{alt_rate} per sq.ft"
        
        spaces_list.append({
            "slug": page_slug,
            "title": page_title,
            "metaTitle": meta_title,
            "metaDescription": meta_desc,
            "categoryTitle": cat_title,
            "locationName": loc_name,
            "cityName": city_name,
            "assetType": asset_type,
            "rentalRate": rate_str,
            "description": f"{cat_desc} available in {loc_name}, {city_name}. Maintained with approved sanction plans, fire safety NOC, high-tension power connectivity, and dedicated vehicular parking.",
            "specs": {
                "typicalSizes": "1,200 sq.ft to 35,000 sq.ft",
                "powerBackup": "100% DG Generator Redundancy",
                "parking": "Dedicated Stilt & Basement Parking",
                "securityDeposit": "3 to 6 Months Rent",
                "lockInPeriod": "24 to 36 Months"
            },
            "faqs": [
                {
                    "question": f"What is the rental rate for {cat_title.lower()} in {loc_name}?",
                    "answer": f"Rental rates for {cat_title.lower()} in {loc_name}, {city_name} average {rate_str} per month, depending on exact floor location, frontage, and fit-out state."
                },
                {
                    "question": f"What are the typical lease terms in {loc_name}?",
                    "answer": f"Standard commercial lease deeds in {loc_name} are signed for 3 to 9 years with a 24 to 36-month lock-in period, paired with a standard 5% annual or 15% triennial rent escalation."
                },
                {
                    "question": f"How fast can NMB arrange a property site visit in {loc_name}?",
                    "answer": f"With our central office in Dwarakanagar, Visakhapatnam, our consultants coordinate in-person property walkthroughs in {loc_name} within 2 to 4 hours of your WhatsApp request."
                }
            ]
        })

print(f"Total commercial spaces generated: {len(spaces_list)}")

out_spaces = """export interface CommercialSpacePage {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  categoryTitle: string;
  locationName: string;
  cityName: string;
  assetType: string;
  rentalRate: string;
  description: string;
  specs: {
    typicalSizes: string;
    powerBackup: string;
    parking: string;
    securityDeposit: string;
    lockInPeriod: string;
  };
  faqs: { question: string; answer: string; }[];
}

export const COMMERCIAL_SPACES: CommercialSpacePage[] = [
"""

for s in spaces_list:
    out_spaces += "  {\n"
    out_spaces += f"    slug: {json.dumps(s['slug'])},\n"
    out_spaces += f"    title: {json.dumps(s['title'])},\n"
    out_spaces += f"    metaTitle: {json.dumps(s['metaTitle'])},\n"
    out_spaces += f"    metaDescription: {json.dumps(s['metaDescription'])},\n"
    out_spaces += f"    categoryTitle: {json.dumps(s['categoryTitle'])},\n"
    out_spaces += f"    locationName: {json.dumps(s['locationName'])},\n"
    out_spaces += f"    cityName: {json.dumps(s['cityName'])},\n"
    out_spaces += f"    assetType: {json.dumps(s['assetType'])},\n"
    out_spaces += f"    rentalRate: {json.dumps(s['rentalRate'])},\n"
    out_spaces += f"    description: {json.dumps(s['description'])},\n"
    out_spaces += f"    specs: {json.dumps(s['specs'])},\n"
    out_spaces += f"    faqs: {json.dumps(s['faqs'])}\n"
    out_spaces += "  },\n"

out_spaces += "];\n"

with open("nmb-leasing/src/data/commercialSpaces.ts", "w") as f:
    f.write(out_spaces)

print(f"Generated src/data/commercialSpaces.ts successfully with {len(spaces_list)} pages.")
print(f"GRAND TOTAL PAGES CREATED: 6 Core + 30 Blogs + {len(locations_data)} Locations + {len(spaces_list)} Spaces = {6 + 30 + len(locations_data) + len(spaces_list)} Pages!")
