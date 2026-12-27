export type CorridorFaq = { question: string; answer: string };

export type Corridor = {
  slug: string;
  name: string;
  title: string;
  summary: string;
  region: string;
  cities: string[];
  keyExits: { label: string; note: string }[];
  hazards: string[];
  triageTips: string[];
  faqs: CorridorFaq[];
};

export const CORRIDORS: Corridor[] = [
  {
    slug: "i-70",
    name: "I-70",
    title: "I-70 Mobile Diesel & Roadside Semi Repair",
    summary:
      "I-70 is the east-west freight spine from Baltimore through Columbus, Indianapolis, St. Louis, Kansas City, and Denver. Night breakdowns stack up around urban interchanges, the Missouri River crossings, and the Colorado mountain grades.",
    region: "Mid-Atlantic to the Rockies",
    cities: [
      "md/baltimore",
      "oh/columbus",
      "in/indianapolis",
      "mo/st-louis",
      "mo/kansas-city",
      "co/denver",
    ],
    keyExits: [
      { label: "Baltimore / I-695", note: "Port drayage and I-95 interchange congestion." },
      { label: "Columbus I-270", note: "Crossroads of I-70 and I-71 with heavy overnight freight." },
      { label: "Indianapolis I-465", note: "Beltway wrecks and tire failures on the south and west legs." },
      { label: "St. Louis I-255 / downtown", note: "River bridges, tight shoulders, and construction zones." },
      { label: "Kansas City downtown loop", note: "I-70 / I-35 merge; limited safe pull-offs." },
      { label: "Denver I-25 interchange", note: "Altitude, weather, and mountain-bound loads heading west." },
    ],
    hazards: [
      "Shoulder width shrinks on urban viaducts and river bridges.",
      "Westbound grades into the Rockies heat brakes and turbos.",
      "Winter ice from Kansas into Colorado can gel untreated fuel.",
    ],
    triageTips: [
      "Note the mile marker and which side of the river or beltway you are on.",
      "If you are derated, do not try to climb Vail or Eisenhower grades.",
      "Tell dispatch whether the trailer is loaded, empty, or a reefer.",
    ],
    faqs: [
      {
        question: "Where do I-70 breakdowns cluster?",
        answer:
          "Most calls come from the Baltimore, Columbus, Indianapolis, St. Louis, Kansas City, and Denver metro stretches, plus mountain grades west of Denver.",
      },
      {
        question: "Can a mobile tech reach a truck on an I-70 bridge?",
        answer:
          "Often yes, but many bridges have no shoulder. If you can, limp to the next exit or wide pull-off before shutting down.",
      },
    ],
  },
  {
    slug: "i-80",
    name: "I-80",
    title: "I-80 Mobile Diesel & Roadside Semi Repair",
    summary:
      "I-80 is a transcontinental truck route from New Jersey across Pennsylvania, Ohio, Indiana, Illinois, Iowa, Nebraska, Wyoming, Utah, and into Northern California. Long rural gaps mean a breakdown can sit far from the next shop.",
    region: "Northeast to Northern California",
    cities: [
      "nj/newark",
      "pa/harrisburg",
      "oh/toledo",
      "in/gary",
      "il/joliet",
      "il/chicago",
      "ia/des-moines",
      "ne/omaha",
      "wy/cheyenne",
      "ut/salt-lake-city",
    ],
    keyExits: [
      { label: "Newark / NJ Turnpike", note: "Port and warehouse traffic with scarce shoulders." },
      { label: "Toledo I-75 / I-90", note: "Lake-effect weather and multi-interstate merges." },
      { label: "Joliet / I-55", note: "Chicago southwest freight belt and intermodal yards." },
      { label: "Des Moines I-35", note: "Cross-Iowa freight with winter wind and ice." },
      { label: "Omaha I-29", note: "Missouri River crossing and packing-plant freight." },
      { label: "Cheyenne I-25", note: "High plains wind, grades, and long distances between services." },
      { label: "Salt Lake I-15", note: "Wasatch grades and westbound desert runs." },
    ],
    hazards: [
      "Wyoming and Nebraska stretches can be 50+ miles between services.",
      "Lake-effect snow around Toledo and Gary closes lanes fast.",
      "Donner-bound traffic west of Salt Lake sees chain laws and steep grades.",
    ],
    triageTips: [
      "If you lose air pressure in rural Wyoming or Nebraska, stay with the unit and mark GPS.",
      "Carry extra DEF in winter; frozen or empty DEF will derate you far from a plaza.",
      "Give the tech the nearest town, not just the interstate number.",
    ],
    faqs: [
      {
        question: "Is I-80 covered at night through Iowa and Nebraska?",
        answer:
          "Yes. Overnight mobile diesel coverage is built around Des Moines, Omaha, and the truck plazas between them. Share mile marker and direction.",
      },
      {
        question: "What if I derate on I-80 in Wyoming?",
        answer:
          "Do not push a 5 mph derate across the high plains. Pull into a wide exit or rest area and start the DEF/DPF triage checklist.",
      },
    ],
  },
  {
    slug: "i-40",
    name: "I-40",
    title: "I-40 Mobile Diesel & Roadside Semi Repair",
    summary:
      "I-40 runs from Wilmington through Knoxville, Nashville, Memphis, Little Rock, Oklahoma City, Amarillo, Albuquerque, and into the Southwest. Heat, grades, and long desert gaps drive aftertreatment and tire failures.",
    region: "Carolinas to the Southwest",
    cities: [
      "nc/greensboro",
      "tn/knoxville",
      "tn/nashville",
      "tn/memphis",
      "ar/little-rock",
      "ok/oklahoma-city",
      "tx/amarillo",
      "nm/albuquerque",
    ],
    keyExits: [
      { label: "Knoxville I-75 / I-81", note: "Mountain freight and steep approaches." },
      { label: "Nashville I-24 / I-65", note: "Music City freight triangle with tight urban shoulders." },
      { label: "Memphis I-55 / I-240", note: "Mississippi River bridges and overnight sort freight." },
      { label: "Little Rock I-30", note: "River valley humidity and summer heat soak." },
      { label: "Oklahoma City I-35", note: "Crossroads of north-south and east-west freight." },
      { label: "Amarillo I-27", note: "High plains wind and long gaps to the west." },
      { label: "Albuquerque I-25", note: "Altitude, grades, and desert temperature swings." },
    ],
    hazards: [
      "Summer asphalt and ambient heat cook tires and aftertreatment.",
      "Desert stretches west of Amarillo have limited night services.",
      "Appalachian grades east of Nashville punish weak brakes and turbos.",
    ],
    triageTips: [
      "On a blowout, get the unit as far onto the shoulder as the load allows.",
      "If coolant temp climbs on a grade, shut down before you warp a head.",
      "Share whether you are east or west of the Mississippi — coverage zones split there.",
    ],
    faqs: [
      {
        question: "Who uses I-40 for overnight freight?",
        answer:
          "Parcel, grocery, and automotive freight run I-40 around the clock through Memphis, Oklahoma City, and Amarillo.",
      },
      {
        question: "Can I get a forced regen on I-40?",
        answer:
          "Mobile techs on this corridor regularly handle DPF soot-load and DEF derates. Pull to a safe exit first.",
      },
    ],
  },
  {
    slug: "i-35",
    name: "I-35",
    title: "I-35 Mobile Diesel & Roadside Semi Repair",
    summary:
      "I-35 is the NAFTA/USMCA spine from Laredo through San Antonio, Austin, Dallas–Fort Worth, Oklahoma City, Kansas City, Des Moines, and Minneapolis. Border freight and just-in-time loads make downtime expensive.",
    region: "Texas border to the Upper Midwest",
    cities: [
      "tx/laredo",
      "tx/san-antonio",
      "tx/dallas",
      "tx/fort-worth",
      "ok/oklahoma-city",
      "mo/kansas-city",
      "ia/des-moines",
      "mn/minneapolis",
    ],
    keyExits: [
      { label: "Laredo World Trade Bridge approaches", note: "Cross-border drayage and inspection queues." },
      { label: "San Antonio I-10 / I-37", note: "South Texas heat and military/industrial freight." },
      { label: "Dallas I-30 / I-20", note: "Metroplex congestion; I-35E vs I-35W split." },
      { label: "Fort Worth I-35W", note: "Alliance corridor and northbound plains freight." },
      { label: "Kansas City I-70", note: "Mid-continent interchange with limited shoulders." },
      { label: "Minneapolis I-94", note: "Winter starts, gelled fuel, and battery failures." },
    ],
    hazards: [
      "Laredo heat plus idle time in inspection lines cooks batteries and DEF.",
      "DFW construction zones change exits weekly.",
      "North of Des Moines, winter diesel and air-dryer freeze-ups spike.",
    ],
    triageTips: [
      "Say I-35E or I-35W in Dallas–Fort Worth — they are different roads.",
      "If you break down in the Laredo queue, note the bridge and lane.",
      "A loaded reefer on I-35 in August needs a no-cool call, not just a tractor tech.",
    ],
    faqs: [
      {
        question: "Is I-35 the main Laredo freight route?",
        answer:
          "Yes. Most northbound cross-border truck freight leaves Laredo on I-35 toward San Antonio and the Metroplex.",
      },
      {
        question: "Where should I pull off on I-35 in Dallas?",
        answer:
          "Use a numbered exit with a truck stop or wide frontage road. Downtown elevated sections have almost no shoulder.",
      },
    ],
  },
  {
    slug: "i-95",
    name: "I-95",
    title: "I-95 Mobile Diesel & Roadside Semi Repair",
    summary:
      "I-95 is the East Coast freight artery from Miami through Jacksonville, Savannah, Charleston, Richmond, Baltimore, Philadelphia, Newark, and north. Port drayage, toll plazas, and tight urban shoulders define breakdowns here.",
    region: "Florida to the Northeast",
    cities: [
      "fl/miami",
      "fl/jacksonville",
      "ga/savannah",
      "sc/charleston",
      "va/richmond",
      "md/baltimore",
      "pa/philadelphia",
      "nj/newark",
      "nj/elizabeth",
    ],
    keyExits: [
      { label: "Miami / Port of Miami approaches", note: "Drayage, heat, and scarce truck parking." },
      { label: "Jacksonville I-10", note: "Southeast crossroads for north-south and Gulf freight." },
      { label: "Savannah port connectors", note: "Container freight and humid electrical faults." },
      { label: "Richmond I-64", note: "Mid-Atlantic merge with frequent construction." },
      { label: "Baltimore tunnels / I-895", note: "Hazmat and height restrictions; plan the pull-off." },
      { label: "Newark / Elizabeth port", note: "NJ Turnpike congestion and night warehouse turns." },
    ],
    hazards: [
      "Many I-95 urban stretches have no shoulder and live traffic at 2 AM.",
      "Hurricane season floods ramps from Florida through the Carolinas.",
      "Northeast winter plus road salt attacks air lines and ABS sensors.",
    ],
    triageTips: [
      "If you cannot reach a shoulder, put hazards on and stay belted until help arrives.",
      "Port appointment freight: tell the tech the terminal and last free time if a reefer is involved.",
      "Give mile marker plus the nearest exit name — I-95 numbering resets by state.",
    ],
    faqs: [
      {
        question: "Why is I-95 hard for roadside repair?",
        answer:
          "Urban I-95 often has narrow shoulders, barriers, and heavy night traffic. Techs usually meet you at the next safe exit or truck-legal lot.",
      },
      {
        question: "Do I need a mobile diesel tech or a port mechanic?",
        answer:
          "If you are outside the terminal gate, a mobile roadside tech is the right first call. Inside a terminal, follow port rules.",
      },
    ],
  },
  {
    slug: "i-10",
    name: "I-10",
    title: "I-10 Mobile Diesel & Roadside Semi Repair",
    summary:
      "I-10 crosses the southern United States from Jacksonville through New Orleans, Houston, San Antonio, El Paso, Phoenix, and the Inland Empire. Heat, humidity, and long desert miles drive tire, cooling, and aftertreatment calls.",
    region: "Florida to Southern California",
    cities: [
      "fl/jacksonville",
      "la/new-orleans",
      "tx/houston",
      "tx/san-antonio",
      "tx/el-paso",
      "az/phoenix",
      "ca/ontario",
      "ca/los-angeles",
      "ca/fontana",
    ],
    keyExits: [
      { label: "Jacksonville I-95", note: "Southeast start of the southern transcon." },
      { label: "New Orleans I-10 twin spans", note: "Bridges, humidity, and storm detours." },
      { label: "Houston I-45 / I-69", note: "Energy corridor freight and Gulf humidity." },
      { label: "San Antonio I-35", note: "South Texas crossroads." },
      { label: "El Paso I-25", note: "Border freight, altitude, and desert heat." },
      { label: "Phoenix I-17", note: "Summer heat soak and monsoon storms." },
      { label: "Ontario / Fontana I-15", note: "Inland Empire warehouses and port-bound loads." },
    ],
    hazards: [
      "West Texas and Arizona summer temps cause tire blowouts and coolant loss.",
      "Gulf Coast storms flood low ramps and rest areas.",
      "LA Basin night construction leaves short merge lanes.",
    ],
    triageTips: [
      "In desert heat, shut down a cooking engine before you add a head gasket to the bill.",
      "A trailer blowout on I-10 west of El Paso: stay visible; shoulders can be soft.",
      "Tell dispatch if the load is produce or pharma — reefer time matters more than tractor time.",
    ],
    faqs: [
      {
        question: "Is I-10 covered overnight through West Texas?",
        answer:
          "Coverage is thinner than in Houston or Phoenix. Share GPS, mile marker, and the next town so dispatch can route the closest tech.",
      },
      {
        question: "What fails most on I-10 in summer?",
        answer:
          "Tires, batteries, cooling systems, and DPF/DEF systems under heat and long idle times.",
      },
    ],
  },
  {
    slug: "i-5",
    name: "I-5",
    title: "I-5 Mobile Diesel & Roadside Semi Repair",
    summary:
      "I-5 is the West Coast north-south route from the Mexican border through Los Angeles, the Central Valley, Portland, and Seattle. Grades, agricultural freight, and coastal weather shape roadside calls.",
    region: "California, Oregon, Washington",
    cities: [
      "ca/los-angeles",
      "ca/bakersfield",
      "or/portland",
      "wa/seattle",
    ],
    keyExits: [
      { label: "Los Angeles I-710 / I-10", note: "Port drayage into the basin." },
      { label: "Bakersfield / Grapevine", note: "I-5 Tejon Pass grades; brakes and turbos." },
      { label: "Central Valley farm freight", note: "Ag loads, dust, and long straight miles." },
      { label: "Portland I-84", note: "Columbia Gorge weather and east-west split." },
      { label: "Seattle I-90", note: "Puget Sound grades, rain, and port freight." },
    ],
    hazards: [
      "Grapevine and Siskiyou grades punish brakes and cooling systems.",
      "Valley tule fog drops visibility to a few truck lengths.",
      "Pacific Northwest rain hides debris and standing water.",
    ],
    triageTips: [
      "If brakes fade on the Grapevine, use runaway ramps — do not ride them to the bottom.",
      "In tule fog, get as far off the travel lane as you can and stay in the cab if the shoulder is tight.",
      "Name the pass or valley town; I-5 mile markers restart at each state line.",
    ],
    faqs: [
      {
        question: "Can a mobile tech work the Grapevine?",
        answer:
          "Yes, but safety comes first. If the truck is rolling backward or brakes are gone, call 911 and CHP before a mechanic.",
      },
      {
        question: "Is I-5 covered between Redding and Portland?",
        answer:
          "That stretch is rural. Send GPS and the nearest exit town so a tech is not hunting the wrong side of a pass.",
      },
    ],
  },
  {
    slug: "i-90",
    name: "I-90",
    title: "I-90 Mobile Diesel & Roadside Semi Repair",
    summary:
      "I-90 is the northern transcon from Seattle through Billings, Sioux Falls, Chicago, Cleveland, Buffalo, and into Massachusetts. Winter weather and mountain passes create cold-start, DEF, and chain-up breakdowns.",
    region: "Pacific Northwest to the Northeast",
    cities: [
      "wa/seattle",
      "mt/billings",
      "sd/sioux-falls",
      "il/chicago",
      "oh/cleveland",
      "oh/toledo",
      "ny/buffalo",
    ],
    keyExits: [
      { label: "Seattle I-5", note: "Port freight and Snoqualmie-bound loads." },
      { label: "Billings I-94", note: "Northern plains split; long winter miles." },
      { label: "Sioux Falls I-29", note: "Upper Midwest ag and meat freight." },
      { label: "Chicago I-94 / I-294", note: "Tollway congestion and lake-effect snow." },
      { label: "Cleveland I-77 / I-71", note: "Lake Erie weather and industrial freight." },
      { label: "Buffalo I-190", note: "Border freight and lake-effect whiteouts." },
    ],
    hazards: [
      "Snoqualmie and northern plains blizzards close the road with little warning.",
      "DEF freezes and air dryers ice up below zero.",
      "Chicago and Cleveland night construction leaves short tapers.",
    ],
    triageTips: [
      "If DEF freezes, do not keep cycling the key — you can force a derate.",
      "Chain laws on mountain passes: a breakdown in the chain-up area is a safety emergency.",
      "Give the tech the direction and the nearest town; I-90 rural exits are far apart.",
    ],
    faqs: [
      {
        question: "What winter failures are common on I-90?",
        answer:
          "Gelled fuel, frozen DEF, weak batteries, iced air dryers, and ABS sensor faults from slush and salt.",
      },
      {
        question: "Can I get mobile diesel help in Montana overnight?",
        answer:
          "Billings is the hub. Rural I-90 calls need GPS and patience; share whether you are east or west of the last town.",
      },
    ],
  },
  {
    slug: "i-75",
    name: "I-75",
    title: "I-75 Mobile Diesel & Roadside Semi Repair",
    summary:
      "I-75 runs from Miami through Tampa, Atlanta, Chattanooga, Knoxville, Cincinnati, Toledo, and Detroit. Auto, produce, and parcel freight keep this corridor busy overnight.",
    region: "Florida to Michigan",
    cities: [
      "fl/miami",
      "fl/tampa",
      "ga/atlanta",
      "tn/chattanooga",
      "tn/knoxville",
      "ky/louisville",
      "oh/cincinnati",
      "oh/toledo",
      "mi/detroit",
    ],
    keyExits: [
      { label: "Tampa I-4", note: "Florida freight split toward Orlando and the Gulf." },
      { label: "Atlanta I-285", note: "Perimeter congestion; downtown connector is a trap for breakdowns." },
      { label: "Chattanooga I-24", note: "Ridge cuts and steep approaches." },
      { label: "Knoxville I-40", note: "East Tennessee crossroads." },
      { label: "Cincinnati I-71 / I-74", note: "Ohio River bridges and metro freight." },
      { label: "Detroit I-94 / Ambassador approaches", note: "Border and auto-plant freight." },
    ],
    hazards: [
      "Atlanta I-75/85 downtown connector has almost no shoulder.",
      "Florida summer storms drop visibility and flood ramps.",
      "Michigan winter salt and cold starts hit batteries and air systems.",
    ],
    triageTips: [
      "If you fail on the Atlanta connector, stay with the truck and call 511/HERO if available, then a mechanic.",
      "A produce reefer on I-75 southbound in July is a cargo emergency as well as a tractor emergency.",
      "Say which side of the Ohio River you are on around Cincinnati.",
    ],
    faqs: [
      {
        question: "Where do I-75 breakdowns pile up?",
        answer:
          "Atlanta, Chattanooga grades, Cincinnati river crossings, and Detroit metro interchanges see the most overnight calls.",
      },
      {
        question: "Is Louisville on I-75?",
        answer:
          "Louisville sits just west of I-75 on I-65. Many I-75 fleets still stage and repair there via the I-64/I-71 connections.",
      },
    ],
  },
  {
    slug: "i-65",
    name: "I-65",
    title: "I-65 Mobile Diesel & Roadside Semi Repair",
    summary:
      "I-65 connects Mobile and the Gulf Coast with Birmingham, Nashville, Louisville, Indianapolis, Gary, and Chicago. Auto, steel, and parcel freight run this corridor day and night.",
    region: "Gulf Coast to Lake Michigan",
    cities: [
      "al/birmingham",
      "tn/nashville",
      "ky/louisville",
      "in/indianapolis",
      "in/gary",
      "il/chicago",
    ],
    keyExits: [
      { label: "Birmingham I-20 / I-59", note: "Southern crossroads and steel/auto freight." },
      { label: "Nashville I-24 / I-40", note: "Music City freight triangle." },
      { label: "Louisville I-64 / I-71", note: "Ohio River bridges and UPS Worldport freight." },
      { label: "Indianapolis I-70", note: "Crossroads of America; beltway tire and brake calls." },
      { label: "Gary I-80 / I-90", note: "Steel corridor into Chicago." },
    ],
    hazards: [
      "Ohio River bridges around Louisville have limited shoulders.",
      "Indiana and Kentucky winter ice arrives fast on open stretches.",
      "Chicago south-side merges leave little room for a disabled tractor.",
    ],
    triageTips: [
      "If you derate south of Louisville, do not try to climb the Kentucky hills at 5 mph.",
      "Worldport and auto-plant appointment freight: tell dispatch the appointment time.",
      "On I-65 through Indianapolis, use I-465 exits rather than stopping on the inner loop if you can still roll.",
    ],
    faqs: [
      {
        question: "Is I-65 a 24/7 freight corridor?",
        answer:
          "Yes. Parcel, automotive, and steel freight keep I-65 busy overnight from Birmingham to Chicago.",
      },
      {
        question: "What should I tell a tech on I-65?",
        answer:
          "Mile marker, direction, nearest exit, whether you are loaded, and any SPN/FMI on the dash.",
      },
    ],
  },
];

export function getCorridor(slug: string): Corridor | undefined {
  return CORRIDORS.find((corridor) => corridor.slug === slug);
}

export function matchCorridors(query: string): Corridor[] {
  const q = query.trim().toLowerCase().replace(/\s+/g, "");
  if (!q) return [];
  return CORRIDORS.filter((corridor) => {
    const compact = corridor.name.toLowerCase().replace("-", "");
    return (
      corridor.slug.includes(q.replace("-", "")) ||
      corridor.name.toLowerCase().includes(query.trim().toLowerCase()) ||
      compact.includes(q.replace("-", "")) ||
      corridor.region.toLowerCase().includes(query.trim().toLowerCase())
    );
  });
}
