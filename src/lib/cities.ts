export type City = {
  slug: string;
  name: string;
  state: string;
  stateName: string;
  corridors: string[];
  freightContext: string;
  landmarks: string[];
  triageTips: string[];
};

export const CITIES: City[] = [
  {
    slug: "kansas-city",
    name: "Kansas City",
    state: "mo",
    stateName: "Missouri",
    corridors: ["i-70", "i-35"],
    freightContext:
      "Kansas City sits on the I-70 / I-35 crossroads and is a mid-continent rail and truck hub. Overnight breakdowns cluster on the downtown loop, I-435, and the Missouri River bridges where shoulders disappear.",
    landmarks: ["Downtown loop", "I-435 belt", "Argentine and industrial bottoms"],
    triageTips: [
      "Say whether you are on the Missouri or Kansas side of the state line.",
      "If you derate on the downtown loop, take the next numbered exit rather than stopping on the viaduct.",
    ],
  },
  {
    slug: "st-louis",
    name: "St. Louis",
    state: "mo",
    stateName: "Missouri",
    corridors: ["i-70"],
    freightContext:
      "St. Louis freight stacks on I-70, I-55, I-44, and I-64 around the Mississippi bridges. Construction, short merges, and river humidity make electrical and air-system faults common on night runs.",
    landmarks: ["Poplar Street Bridge approaches", "I-270 belt", "North river industrial"],
    triageTips: [
      "Name the bridge if you fail near the river — eastbound and westbound coverage can differ.",
      "A loaded reefer on I-70 through downtown needs a safe lot, not a bridge shoulder.",
    ],
  },
  {
    slug: "springfield",
    name: "Springfield",
    state: "mo",
    stateName: "Missouri",
    corridors: ["i-44"],
    freightContext:
      "Springfield is the Ozarks hub on I-44 between St. Louis and Oklahoma City. Grades, fog, and livestock or grocery freight keep roadside tire and brake calls steady.",
    landmarks: ["I-44 / US-65", "North Springfield truck plazas"],
    triageTips: [
      "Ozark fog: get fully off the travel lane before you open a hood.",
      "Share the nearest I-44 exit number; rural shoulders vary.",
    ],
  },
  {
    slug: "dallas",
    name: "Dallas",
    state: "tx",
    stateName: "Texas",
    corridors: ["i-35", "i-20", "i-30"],
    freightContext:
      "Dallas freight runs I-35E, I-30, I-20, and I-45 through a metro that never really sleeps. Summer heat, construction, and warehouse turns in South Dallas and Wilmer drive aftertreatment and tire failures.",
    landmarks: ["I-35E / I-30 mixmaster", "South Dallas / Wilmer DCs", "I-20 east industrial"],
    triageTips: [
      "Specify I-35E versus I-35W — they split south and north of the Metroplex.",
      "If you can still roll, leave elevated downtown sections before shutting down.",
    ],
  },
  {
    slug: "houston",
    name: "Houston",
    state: "tx",
    stateName: "Texas",
    corridors: ["i-10", "i-45"],
    freightContext:
      "Houston is a Gulf energy and port hub on I-10, I-45, and I-69. Humidity, flood-prone ramps, and petrochemical freight mean electrical, air-dryer, and hazmat-aware roadside work.",
    landmarks: ["Port of Houston approaches", "I-10 Katy / East Freeway", "I-45 Gulf Freeway"],
    triageTips: [
      "After a Gulf storm, assume standing water on frontage roads.",
      "Tell the tech if the load is hazmat; some lots will not take the unit.",
    ],
  },
  {
    slug: "laredo",
    name: "Laredo",
    state: "tx",
    stateName: "Texas",
    corridors: ["i-35"],
    freightContext:
      "Laredo is the busiest US-Mexico truck port. I-35 northbound carries cross-border freight after long idle times at the bridges, which cooks batteries, DEF, and tires in South Texas heat.",
    landmarks: ["World Trade Bridge approaches", "I-35 Mines corridor", "North Laredo yards"],
    triageTips: [
      "If you fail in a bridge queue, give the bridge name and lane.",
      "Idle-time derates are common after inspections — capture SPN/FMI before cycling the key.",
    ],
  },
  {
    slug: "san-antonio",
    name: "San Antonio",
    state: "tx",
    stateName: "Texas",
    corridors: ["i-10", "i-35"],
    freightContext:
      "San Antonio sits where I-10, I-35, and I-37 meet. Military, grocery, and border freight share tight urban interchanges and hot summer pavement.",
    landmarks: ["I-10 / I-35 downtown", "I-37 south", "Loop 410 truck stops"],
    triageTips: [
      "Loop 410 plazas are safer repair spots than downtown I-35.",
      "Share whether you are northbound toward Austin or southbound toward Laredo.",
    ],
  },
  {
    slug: "fort-worth",
    name: "Fort Worth",
    state: "tx",
    stateName: "Texas",
    corridors: ["i-35", "i-20", "i-30"],
    freightContext:
      "Fort Worth anchors the west Metroplex on I-35W, I-30, and I-20, with Alliance and intermodal freight to the north. Night breakdowns often happen on the I-35W construction stretches.",
    landmarks: ["Alliance corridor", "I-35W / I-820", "West Fort Worth I-20"],
    triageTips: [
      "Alliance and Haslet exits are the usual truck-legal pull-offs.",
      "Say I-35W, not just I-35.",
    ],
  },
  {
    slug: "el-paso",
    name: "El Paso",
    state: "tx",
    stateName: "Texas",
    corridors: ["i-10"],
    freightContext:
      "El Paso is a border and I-10 desert hub. Heat, altitude, and long westbound gaps toward New Mexico make cooling, tire, and DEF calls serious overnight events.",
    landmarks: ["I-10 / US-54", "Bridge of the Americas approaches", "East El Paso yards"],
    triageTips: [
      "Desert heat: shut down a cooking engine before the head gasket fails.",
      "Give the tech the nearest town westbound — services thin out quickly.",
    ],
  },
  {
    slug: "amarillo",
    name: "Amarillo",
    state: "tx",
    stateName: "Texas",
    corridors: ["i-40"],
    freightContext:
      "Amarillo is the Texas Panhandle crossroads of I-40 and I-27. Wind, winter ice, and long distances east to Oklahoma City or west to Albuquerque define roadside risk.",
    landmarks: ["I-40 / I-27", "East Amarillo truck plazas"],
    triageTips: [
      "High wind can make a shoulder tire change dangerous — wait for a tech if the trailer is light.",
      "Share mile marker; Panhandle exits are far apart.",
    ],
  },
  {
    slug: "chicago",
    name: "Chicago",
    state: "il",
    stateName: "Illinois",
    corridors: ["i-80", "i-90", "i-55", "i-65"],
    freightContext:
      "Chicago is the nation’s rail and truck interchange, with I-90, I-94, I-80, I-55, and I-57 feeding intermodal yards. Tollways, lake-effect snow, and scarce shoulders make night breakdowns high-risk.",
    landmarks: ["I-294 / I-90 tollways", "Bedford Park / Hodgkins yards", "South Side I-94"],
    triageTips: [
      "If you fail on a Chicago expressway, stay in the cab unless the shoulder is wide and protected.",
      "Name the expressway and direction; I-90 and I-94 overlap in places.",
    ],
  },
  {
    slug: "joliet",
    name: "Joliet",
    state: "il",
    stateName: "Illinois",
    corridors: ["i-80", "i-55"],
    freightContext:
      "Joliet is Chicago’s southwest intermodal and warehouse belt on I-80 and I-55. Container freight, winter salt, and yard congestion produce overnight tire, gladhand, and electrical calls.",
    landmarks: ["I-80 / I-55", "CenterPoint and intermodal ramps", "US-53 industrial"],
    triageTips: [
      "Yard breakdowns: give the facility name and gate, not just Joliet.",
      "I-80 shoulders west of Joliet are better repair spots than the I-55 merge.",
    ],
  },
  {
    slug: "indianapolis",
    name: "Indianapolis",
    state: "in",
    stateName: "Indiana",
    corridors: ["i-70", "i-65"],
    freightContext:
      "Indianapolis is the Crossroads of America: I-70, I-65, I-69, and I-74. Parcel and manufacturing freight run the I-465 belt overnight, where tire and brake calls are constant.",
    landmarks: ["I-465 belt", "I-70 west side DCs", "I-65 south industrial"],
    triageTips: [
      "Prefer an I-465 exit over stopping on the inner I-70/I-65 loop.",
      "Share which quadrant of the belt you are on.",
    ],
  },
  {
    slug: "gary",
    name: "Gary",
    state: "in",
    stateName: "Indiana",
    corridors: ["i-80", "i-90", "i-65"],
    freightContext:
      "Gary and northwest Indiana sit on I-80, I-90, and I-65 at the Chicago steel and freight gate. Lake-effect snow, industrial traffic, and tight shoulders define winter breakdowns.",
    landmarks: ["I-80 / I-65", "I-90 Indiana Toll Road", "Steel mill industrial"],
    triageTips: [
      "Toll Road mile markers differ from I-80/I-94 — say which road you are on.",
      "Lake-effect whiteouts: stay with the unit and keep hazards on.",
    ],
  },
  {
    slug: "columbus",
    name: "Columbus",
    state: "oh",
    stateName: "Ohio",
    corridors: ["i-70"],
    freightContext:
      "Columbus is an I-70 / I-71 logistics hub with dense DC freight on the outerbelt. Overnight calls cluster on I-270 and the west-side warehouse corridors.",
    landmarks: ["I-270 outerbelt", "Rickenbacker area", "West Columbus I-70 DCs"],
    triageTips: [
      "Rickenbacker and Groveport exits are truck-friendly repair spots.",
      "Share I-270 direction; the belt is long.",
    ],
  },
  {
    slug: "cleveland",
    name: "Cleveland",
    state: "oh",
    stateName: "Ohio",
    corridors: ["i-90"],
    freightContext:
      "Cleveland freight runs I-90, I-71, and I-77 along Lake Erie. Lake-effect snow, industrial corridors, and winter salt drive battery, air-dryer, and ABS faults.",
    landmarks: ["I-90 / Innerbelt", "I-77 south industrial", "Hopkins / Brook Park freight"],
    triageTips: [
      "Lake-effect bands can close I-90 with little warning — get to a plaza if you still have power.",
      "Salt-season ABS faults: capture the code before clearing it.",
    ],
  },
  {
    slug: "cincinnati",
    name: "Cincinnati",
    state: "oh",
    stateName: "Ohio",
    corridors: ["i-75"],
    freightContext:
      "Cincinnati sits on I-75, I-71, and I-74 at the Ohio River. Bridge approaches, hills, and grocery freight make brake and cooling calls common.",
    landmarks: ["Ohio River bridges", "I-275 belt", "West Chester / Sharonville freight"],
    triageTips: [
      "Say Ohio or Kentucky side of the river.",
      "Hills on I-71/I-75: do not ride fading brakes into downtown.",
    ],
  },
  {
    slug: "toledo",
    name: "Toledo",
    state: "oh",
    stateName: "Ohio",
    corridors: ["i-80", "i-90", "i-75"],
    freightContext:
      "Toledo is where I-75 meets the Ohio Turnpike and I-90 near Lake Erie. Auto freight and lake-effect weather keep roadside diesel demand high overnight.",
    landmarks: ["Ohio Turnpike / I-75", "I-280", "North Toledo industrial"],
    triageTips: [
      "Turnpike mile markers are not the same as I-75 — name the road.",
      "Winter: check air dryer purge before you assume a compressor failure.",
    ],
  },
  {
    slug: "memphis",
    name: "Memphis",
    state: "tn",
    stateName: "Tennessee",
    corridors: ["i-40", "i-55"],
    freightContext:
      "Memphis is a global parcel and river hub on I-40 and I-55. Overnight sort freight, Mississippi bridges, and summer heat produce tire, electrical, and reefer calls.",
    landmarks: ["I-40 / I-55", "I-240 belt", "Airport and Lamar industrial"],
    triageTips: [
      "Name the bridge if you fail at the Mississippi.",
      "Parcel appointment freight: tell dispatch the sort window.",
    ],
  },
  {
    slug: "nashville",
    name: "Nashville",
    state: "tn",
    stateName: "Tennessee",
    corridors: ["i-40", "i-24", "i-65"],
    freightContext:
      "Nashville is a freight triangle of I-40, I-24, and I-65. Downtown construction and music-city traffic leave little shoulder; most repairs happen at I-440 or outer exits.",
    landmarks: ["I-24 / I-40 split", "I-440", "La Vergne / Smyrna freight"],
    triageTips: [
      "If you can limp, leave the downtown I-40/I-24 mixmaster.",
      "Share which interstate and direction — three majors cross here.",
    ],
  },
  {
    slug: "knoxville",
    name: "Knoxville",
    state: "tn",
    stateName: "Tennessee",
    corridors: ["i-40", "i-75"],
    freightContext:
      "Knoxville sits on I-40, I-75, and I-81 at the edge of the Appalachians. Grades, fog, and mountain weather punish brakes, turbos, and aftertreatment.",
    landmarks: ["I-40 / I-75", "I-640", "East Knox industrial"],
    triageTips: [
      "Do not start a mountain grade already derated.",
      "Fog on I-40 east: get fully off the travel lane.",
    ],
  },
  {
    slug: "chattanooga",
    name: "Chattanooga",
    state: "tn",
    stateName: "Tennessee",
    corridors: ["i-75", "i-24"],
    freightContext:
      "Chattanooga freight climbs ridge cuts on I-24 and I-75. Brake fade, tire heat, and summer storms are the usual roadside problems.",
    landmarks: ["I-24 / I-75 ridge cuts", "I-24 Monteagle approach", "Enterprise South industrial"],
    triageTips: [
      "If brakes fade on Monteagle or the ridge cuts, use runaway ramps.",
      "Share whether you are northbound toward Knoxville or southbound toward Atlanta.",
    ],
  },
  {
    slug: "atlanta",
    name: "Atlanta",
    state: "ga",
    stateName: "Georgia",
    corridors: ["i-75", "i-85", "i-20"],
    freightContext:
      "Atlanta is the Southeast freight capital on I-75, I-85, and I-20. The downtown connector has almost no shoulder; HERO units and mobile techs usually meet trucks at I-285 or a numbered exit.",
    landmarks: ["Downtown connector", "I-285 perimeter", "South Atlanta / Forest Park DCs"],
    triageTips: [
      "Never plan a repair on the downtown connector if the truck can still roll.",
      "Give I-285 direction and the nearest exit name.",
    ],
  },
  {
    slug: "savannah",
    name: "Savannah",
    state: "ga",
    stateName: "Georgia",
    corridors: ["i-95", "i-16"],
    freightContext:
      "Savannah is a major container port tied to I-95 and I-16. Humidity, drayage queues, and reefer export freight drive electrical and no-cool calls.",
    landmarks: ["Garden City / port gates", "I-95 / I-16", "Pooler warehouse belt"],
    triageTips: [
      "Outside the terminal gate, call roadside; inside, follow port rules.",
      "Reefer export loads: note setpoint and last pulp temp if you have it.",
    ],
  },
  {
    slug: "charlotte",
    name: "Charlotte",
    state: "nc",
    stateName: "North Carolina",
    corridors: ["i-85", "i-77"],
    freightContext:
      "Charlotte freight runs I-85 and I-77 through a fast-growing DC market. Overnight tire and aftertreatment calls cluster on I-485 and the west-side warehouse belt.",
    landmarks: ["I-485 belt", "I-85 west DCs", "I-77 north toward Statesville"],
    triageTips: [
      "I-485 is the safer repair belt versus uptown I-77.",
      "Share which side of the city — Charlotte sprawl is wide.",
    ],
  },
  {
    slug: "greensboro",
    name: "Greensboro",
    state: "nc",
    stateName: "North Carolina",
    corridors: ["i-40", "i-85"],
    freightContext:
      "Greensboro sits on I-40 and I-85 in the Piedmont Triad, with furniture, parcel, and manufacturing freight. Night calls often come from I-73/I-840 and the airport industrial area.",
    landmarks: ["I-40 / I-85", "PTI airport industrial", "I-840"],
    triageTips: [
      "Triad cities are close; name Greensboro, High Point, or Winston-Salem.",
      "I-40 construction zones change weekly — give the exit number.",
    ],
  },
  {
    slug: "jacksonville",
    name: "Jacksonville",
    state: "fl",
    stateName: "Florida",
    corridors: ["i-95", "i-10"],
    freightContext:
      "Jacksonville is the Southeast crossroads of I-95 and I-10, with port, auto, and military freight. Heat, humidity, and hurricane-season flooding shape roadside work.",
    landmarks: ["I-95 / I-10", "JAXPORT approaches", "Westside I-10 DCs"],
    triageTips: [
      "After heavy rain, avoid flooded frontage roads.",
      "Port drayage: give the terminal and whether you are loaded.",
    ],
  },
  {
    slug: "miami",
    name: "Miami",
    state: "fl",
    stateName: "Florida",
    corridors: ["i-95", "i-75"],
    freightContext:
      "Miami freight is port, air-cargo, and produce on I-95 and the Turnpike, with I-75 starting on the west side. Truck parking is scarce; heat and humidity punish batteries and reefers.",
    landmarks: ["Port of Miami / I-395", "Airport cargo district", "Medley / Hialeah industrial"],
    triageTips: [
      "Truck-legal lots are limited — tell the tech if you are on a tight urban shoulder.",
      "Produce reefers: a no-cool is a cargo emergency.",
    ],
  },
  {
    slug: "tampa",
    name: "Tampa",
    state: "fl",
    stateName: "Florida",
    corridors: ["i-75", "i-4"],
    freightContext:
      "Tampa freight runs I-75 and I-4 with port and grocery distribution. Summer storms and tourist traffic on I-4 make night breakdowns messy.",
    landmarks: ["I-75 / I-4", "Port Tampa Bay", "Plant City / Lakeland freight edge"],
    triageTips: [
      "I-4 shoulders are tight; use a numbered exit if you can still roll.",
      "Share Hillsborough vs Polk County if you are east toward Lakeland.",
    ],
  },
  {
    slug: "phoenix",
    name: "Phoenix",
    state: "az",
    stateName: "Arizona",
    corridors: ["i-10", "i-17"],
    freightContext:
      "Phoenix is the desert hub of I-10 and I-17. Extreme summer heat causes tire blowouts, coolant loss, and aftertreatment derates, especially on westbound I-10 toward California.",
    landmarks: ["I-10 / I-17 stack", "West Phoenix / Tolleson DCs", "I-10 east toward Tucson"],
    triageTips: [
      "In 110°F heat, shut down before you add engine damage to a roadside bill.",
      "Monsoon dust storms: stay with the truck and keep lights on.",
    ],
  },
  {
    slug: "ontario",
    name: "Ontario",
    state: "ca",
    stateName: "California",
    corridors: ["i-10", "i-15"],
    freightContext:
      "Ontario and the Inland Empire sit on I-10 and I-15, feeding LA and Long Beach port freight into warehouse country. Night calls cluster on SR-60, I-15, and the warehouse belts of Ontario and Fontana.",
    landmarks: ["I-10 / I-15", "Ontario airport cargo", "SR-60 warehouse corridor"],
    triageTips: [
      "Name Ontario, Fontana, or Mira Loma — the warehouse belt is huge.",
      "CARB and CHP rules apply; stay legal on the shoulder.",
    ],
  },
  {
    slug: "los-angeles",
    name: "Los Angeles",
    state: "ca",
    stateName: "California",
    corridors: ["i-5", "i-10"],
    freightContext:
      "Los Angeles port drayage runs I-710, I-5, and I-10. Night construction, scarce truck parking, and strict enforcement make a planned pull-off essential before a roadside repair.",
    landmarks: ["I-710 port corridor", "I-5 / I-10 East LA interchange", "Commerce / Vernon industrial"],
    triageTips: [
      "If you fail on I-710, get to a truck-legal street if the unit still rolls.",
      "Give the tech the nearest exit and whether you are port-bound.",
    ],
  },
  {
    slug: "fontana",
    name: "Fontana",
    state: "ca",
    stateName: "California",
    corridors: ["i-10", "i-15"],
    freightContext:
      "Fontana is Inland Empire steel and warehouse freight on I-10 and I-15. Overnight tire, gladhand, and DPF calls are common as port loads stage for the basin.",
    landmarks: ["I-10 / Sierra", "I-15 / Baseline", "Kaiser / industrial west"],
    triageTips: [
      "Warehouse gate breakdowns: give the facility and gate number.",
      "I-15 Cajon-bound: do not start the grade derated.",
    ],
  },
  {
    slug: "bakersfield",
    name: "Bakersfield",
    state: "ca",
    stateName: "California",
    corridors: ["i-5"],
    freightContext:
      "Bakersfield sits at the south end of the Central Valley near the Grapevine on I-5 and SR-99. Ag freight, valley fog, and Tejon Pass grades drive brake, turbo, and tire calls.",
    landmarks: ["I-5 / SR-99", "Grapevine approach", "South Bakersfield truck plazas"],
    triageTips: [
      "If brakes fade on the Grapevine, use runaway ramps.",
      "Tule fog: get fully off the travel lane.",
    ],
  },
  {
    slug: "salt-lake-city",
    name: "Salt Lake City",
    state: "ut",
    stateName: "Utah",
    corridors: ["i-15", "i-80"],
    freightContext:
      "Salt Lake City is the Intermountain crossroads of I-15 and I-80. Wasatch grades, winter inversions, and west desert miles toward Nevada shape roadside diesel work.",
    landmarks: ["I-15 / I-80", "West Valley / airport freight", "Parleys Canyon approach"],
    triageTips: [
      "Do not start Parleys or the west desert already derated.",
      "Winter inversions and ice: check air dryer and DEF.",
    ],
  },
  {
    slug: "denver",
    name: "Denver",
    state: "co",
    stateName: "Colorado",
    corridors: ["i-70", "i-25"],
    freightContext:
      "Denver freight runs I-70, I-25, and I-76 at altitude. Westbound I-70 mountain grades, sudden snow, and thin air punish cooling systems, turbos, and brakes.",
    landmarks: ["I-70 / I-25 mousetrap", "Commerce City / I-76", "West I-70 toward Floyd Hill"],
    triageTips: [
      "If you are derated, do not climb toward the Eisenhower Tunnel.",
      "Altitude and weather: share whether you are metro or already in the foothills.",
    ],
  },
  {
    slug: "omaha",
    name: "Omaha",
    state: "ne",
    stateName: "Nebraska",
    corridors: ["i-80"],
    freightContext:
      "Omaha is an I-80 / I-29 Missouri River hub for packing, grain, and east-west freight. Winter wind and ice, plus river-bridge shoulders, define roadside risk.",
    landmarks: ["I-80 / I-29", "Missouri River bridges", "South Omaha industrial"],
    triageTips: [
      "Name Iowa or Nebraska side of the river.",
      "Westbound I-80: services thin toward Lincoln and beyond at night.",
    ],
  },
  {
    slug: "des-moines",
    name: "Des Moines",
    state: "ia",
    stateName: "Iowa",
    corridors: ["i-80", "i-35"],
    freightContext:
      "Des Moines sits on I-80 and I-35 in the middle of Iowa freight. Winter wind, ice, and ag loads make cold-start, DEF, and tire calls common.",
    landmarks: ["I-80 / I-35", "Altoona / east mixmaster", "Southridge freight"],
    triageTips: [
      "Iowa winter: assume gelled fuel or frozen DEF before you condemn an engine.",
      "Share which mixmaster — I-80/I-35 has several.",
    ],
  },
  {
    slug: "louisville",
    name: "Louisville",
    state: "ky",
    stateName: "Kentucky",
    corridors: ["i-65", "i-64"],
    freightContext:
      "Louisville is an Ohio River hub on I-65, I-64, and I-71, with Worldport air freight running overnight. Bridge approaches and river fog are the usual breakdown settings.",
    landmarks: ["Ohio River bridges", "I-65 / I-264", "Worldport / airport freight"],
    triageTips: [
      "Say Indiana or Kentucky side if you fail at the river.",
      "Air-cargo appointment freight: tell dispatch the cutoff time.",
    ],
  },
  {
    slug: "harrisburg",
    name: "Harrisburg",
    state: "pa",
    stateName: "Pennsylvania",
    corridors: ["i-81", "i-76"],
    freightContext:
      "Harrisburg is the central Pennsylvania crossroads of I-81, I-76, and I-83. Warehouse freight for the Northeast corridor runs overnight through river bridges and winter weather.",
    landmarks: ["I-81 / I-83", "I-76 Pennsylvania Turnpike", "Carlisle / west warehouse belt"],
    triageTips: [
      "Turnpike mile markers differ from I-81 — name the road.",
      "Carlisle is the usual truck-stop cluster west of the city.",
    ],
  },
  {
    slug: "philadelphia",
    name: "Philadelphia",
    state: "pa",
    stateName: "Pennsylvania",
    corridors: ["i-95"],
    freightContext:
      "Philadelphia freight runs I-95, I-76, and the port. Tight urban shoulders, river bridges, and Northeast winter salt make night roadside work constrained.",
    landmarks: ["I-95 Delaware waterfront", "Port of Philadelphia", "I-76 Schuylkill"],
    triageTips: [
      "I-95 through Philly has little shoulder — exit if you can still roll.",
      "Share Pennsylvania vs New Jersey side of the river.",
    ],
  },
  {
    slug: "newark",
    name: "Newark",
    state: "nj",
    stateName: "New Jersey",
    corridors: ["i-95", "i-78"],
    freightContext:
      "Newark is a port, airport, and NJ Turnpike hub. I-95, I-78, and I-280 carry container and air-cargo freight through some of the tightest truck corridors in the country.",
    landmarks: ["Port Newark / Elizabeth", "NJ Turnpike exits 13-15", "Newark airport cargo"],
    triageTips: [
      "Turnpike exit numbers matter more than street names.",
      "Port gate breakdowns: give terminal and whether you are loaded.",
    ],
  },
  {
    slug: "elizabeth",
    name: "Elizabeth",
    state: "nj",
    stateName: "New Jersey",
    corridors: ["i-95"],
    freightContext:
      "Elizabeth sits on the NJ Turnpike beside Port Newark-Elizabeth. Drayage, warehouse turns, and scarce parking make overnight mobile diesel and tire work essential.",
    landmarks: ["Port Elizabeth gates", "Turnpike Exit 13A", "Route 1&9 industrial"],
    triageTips: [
      "Give the terminal and last free time if a container is involved.",
      "Turnpike shoulders are not a repair bay — use a truck-legal lot if you can.",
    ],
  },
  {
    slug: "detroit",
    name: "Detroit",
    state: "mi",
    stateName: "Michigan",
    corridors: ["i-75", "i-94"],
    freightContext:
      "Detroit freight runs I-75, I-94, and I-96 with auto-plant and border traffic toward Windsor. Winter cold starts, salt, and plant appointment windows drive overnight diesel demand.",
    landmarks: ["Ambassador Bridge approaches", "I-75 / I-94", "Downriver industrial"],
    triageTips: [
      "Border queues: give the bridge and lane if you fail in line.",
      "Winter: weak batteries and gelled fuel are the first suspects.",
    ],
  },
  {
    slug: "minneapolis",
    name: "Minneapolis",
    state: "mn",
    stateName: "Minnesota",
    corridors: ["i-35", "i-94"],
    freightContext:
      "Minneapolis–Saint Paul freight runs I-35 and I-94. Extreme winter cold causes gelled fuel, frozen DEF, and air-system freeze-ups that strand trucks overnight.",
    landmarks: ["I-35W / I-94", "I-494 / I-694 belt", "Airport / Bloomington freight"],
    triageTips: [
      "Below zero: do not keep cycling a frozen DEF system.",
      "Name Minneapolis vs Saint Paul and the belt vs downtown.",
    ],
  },
  {
    slug: "milwaukee",
    name: "Milwaukee",
    state: "wi",
    stateName: "Wisconsin",
    corridors: ["i-94", "i-43"],
    freightContext:
      "Milwaukee freight runs I-94 and I-43 along Lake Michigan. Lake-effect snow, manufacturing freight, and winter salt drive battery, ABS, and air-dryer calls.",
    landmarks: ["I-94 / I-43 Marquette", "I-894 belt", "Port and Menomonee Valley"],
    triageTips: [
      "Lake-effect bands can isolate a shoulder — stay visible.",
      "Share northbound toward Green Bay or southbound toward Chicago.",
    ],
  },
  {
    slug: "oklahoma-city",
    name: "Oklahoma City",
    state: "ok",
    stateName: "Oklahoma",
    corridors: ["i-40", "i-35"],
    freightContext:
      "Oklahoma City is the I-40 / I-35 crossroads of the southern plains. Wind, ice storms, and long distances to the next metro make roadside planning important.",
    landmarks: ["I-40 / I-35", "I-44", "South OKC truck plazas"],
    triageTips: [
      "Ice storms glaze I-35 and I-40 quickly — do not limp a derate through them.",
      "Share which interstate; the metro is a true crossroads.",
    ],
  },
  {
    slug: "tulsa",
    name: "Tulsa",
    state: "ok",
    stateName: "Oklahoma",
    corridors: ["i-44"],
    freightContext:
      "Tulsa freight runs I-44 and US-75 with energy, manufacturing, and river-valley weather. Night calls often come from the Broken Arrow and west-side industrial belts.",
    landmarks: ["I-44 / US-75", "Port of Catoosa freight", "West Tulsa industrial"],
    triageTips: [
      "Catoosa and port-area breakdowns: give the facility name.",
      "Severe storms: stay with the unit if hail or flooding hits.",
    ],
  },
  {
    slug: "little-rock",
    name: "Little Rock",
    state: "ar",
    stateName: "Arkansas",
    corridors: ["i-40", "i-30"],
    freightContext:
      "Little Rock sits on I-40 and I-30 at the Arkansas River. Humidity, summer heat, and east-west freight through the river valley drive tire and cooling calls.",
    landmarks: ["I-40 / I-30", "Arkansas River bridges", "North Little Rock industrial"],
    triageTips: [
      "Name Little Rock vs North Little Rock.",
      "Summer heat: watch coolant and tire temps before a long I-40 pull.",
    ],
  },
  {
    slug: "birmingham",
    name: "Birmingham",
    state: "al",
    stateName: "Alabama",
    corridors: ["i-65", "i-20"],
    freightContext:
      "Birmingham is a southern crossroads of I-65, I-20, and I-59 with steel, auto, and parcel freight. Hills, summer storms, and downtown interchanges create brake and tire calls.",
    landmarks: ["I-65 / I-20 / I-59", "I-459 belt", "North Birmingham industrial"],
    triageTips: [
      "Hills on I-65: do not ride fading brakes into downtown.",
      "I-459 is often the safer repair belt.",
    ],
  },
  {
    slug: "new-orleans",
    name: "New Orleans",
    state: "la",
    stateName: "Louisiana",
    corridors: ["i-10"],
    freightContext:
      "New Orleans freight runs I-10 across the twin spans and port corridors. Humidity, storm detours, and bridge shoulders make electrical and tire failures high-stakes.",
    landmarks: ["I-10 twin spans", "Port of New Orleans", "I-10 / I-610"],
    triageTips: [
      "Bridge breakdowns: stay with the unit; shoulders are narrow.",
      "Hurricane season: follow evacuation contraflow instructions first.",
    ],
  },
  {
    slug: "albuquerque",
    name: "Albuquerque",
    state: "nm",
    stateName: "New Mexico",
    corridors: ["i-40", "i-25"],
    freightContext:
      "Albuquerque is the I-40 / I-25 desert crossroads at altitude. Temperature swings, grades, and long gaps east to Amarillo or west to Gallup define roadside risk.",
    landmarks: ["I-40 / I-25 Big I", "West mesa truck plazas", "South I-25 industrial"],
    triageTips: [
      "Altitude plus heat: watch coolant and turbo temps.",
      "Westbound I-40: share the next town; services thin out.",
    ],
  },
  {
    slug: "las-vegas",
    name: "Las Vegas",
    state: "nv",
    stateName: "Nevada",
    corridors: ["i-15"],
    freightContext:
      "Las Vegas freight runs I-15 between Southern California and the Intermountain West. Desert heat, grades toward California and Utah, and tourist traffic create tire and cooling failures.",
    landmarks: ["I-15 / US-95", "North Las Vegas industrial", "Sloan / south I-15 plazas"],
    triageTips: [
      "Summer heat: a blowout on I-15 needs a full shoulder and a tech, not a rushed DIY.",
      "Do not start the grade toward Baker or St. George already overheating.",
    ],
  },
  {
    slug: "portland",
    name: "Portland",
    state: "or",
    stateName: "Oregon",
    corridors: ["i-5", "i-84"],
    freightContext:
      "Portland freight runs I-5 and I-84 at the Columbia River. Rain, gorge wind, and port industrial corridors drive electrical, brake, and tire calls.",
    landmarks: ["I-5 / I-84", "Port of Portland", "Swan Island / Rivergate"],
    triageTips: [
      "Gorge wind on I-84: empty trailers are unstable on the shoulder.",
      "Share Oregon vs Washington side of the river.",
    ],
  },
  {
    slug: "seattle",
    name: "Seattle",
    state: "wa",
    stateName: "Washington",
    corridors: ["i-5", "i-90"],
    freightContext:
      "Seattle freight runs I-5 and I-90 with port, aerospace, and mountain-pass traffic. Rain, grades, and Snoqualmie-bound loads make brake and aftertreatment calls common.",
    landmarks: ["Port of Seattle / Duwamish", "I-5 / I-90", "Kent Valley warehouses"],
    triageTips: [
      "Do not start Snoqualmie already derated or low on air.",
      "Kent Valley gate breakdowns: give the warehouse and door if known.",
    ],
  },
  {
    slug: "richmond",
    name: "Richmond",
    state: "va",
    stateName: "Virginia",
    corridors: ["i-95", "i-64"],
    freightContext:
      "Richmond freight runs I-95 and I-64 through a mid-Atlantic DC market. Construction, river bridges, and overnight parcel freight keep roadside demand steady.",
    landmarks: ["I-95 / I-64", "I-295 belt", "South Richmond / Chester industrial"],
    triageTips: [
      "I-295 is often the safer repair belt versus downtown I-95.",
      "Share northbound toward DC or southbound toward Petersburg.",
    ],
  },
  {
    slug: "baltimore",
    name: "Baltimore",
    state: "md",
    stateName: "Maryland",
    corridors: ["i-95", "i-70"],
    freightContext:
      "Baltimore freight runs I-95, I-70, and the port, with tunnel restrictions on I-95 and I-895. Hazmat routing, tight shoulders, and harbor industrial traffic shape roadside work.",
    landmarks: ["Port of Baltimore", "I-95 Fort McHenry / Harbor tunnels", "I-70 west toward Frederick"],
    triageTips: [
      "Know tunnel hazmat and height rules before you divert.",
      "I-70 west of the beltway is an easier repair setting than the tunnels.",
    ],
  },
  {
    slug: "buffalo",
    name: "Buffalo",
    state: "ny",
    stateName: "New York",
    corridors: ["i-90"],
    freightContext:
      "Buffalo freight runs I-90 and I-190 with border traffic toward Ontario. Lake-effect snow, winter cold, and Peace Bridge queues cause cold-start and DEF failures.",
    landmarks: ["I-90 / I-190", "Peace Bridge approaches", "South Buffalo industrial"],
    triageTips: [
      "Lake-effect whiteouts: stay with the truck.",
      "Border queue breakdowns: give the bridge and lane.",
    ],
  },
  {
    slug: "charleston",
    name: "Charleston",
    state: "sc",
    stateName: "South Carolina",
    corridors: ["i-26", "i-526"],
    freightContext:
      "Charleston is a growing container port tied to I-26 and I-526. Humidity, drayage, and coastal storms drive electrical, tire, and reefer calls.",
    landmarks: ["Port terminals", "I-26 / I-526", "North Charleston industrial"],
    triageTips: [
      "Port gate vs public road: follow terminal rules inside the fence.",
      "Coastal flooding: do not pull onto a flooded shoulder.",
    ],
  },
  {
    slug: "cheyenne",
    name: "Cheyenne",
    state: "wy",
    stateName: "Wyoming",
    corridors: ["i-80", "i-25"],
    freightContext:
      "Cheyenne sits on I-80 and I-25 on the high plains. Wind, winter closures, and long distances to the next city make a breakdown a survival and freight problem.",
    landmarks: ["I-80 / I-25", "East Cheyenne truck plazas", "Westbound toward Laramie"],
    triageTips: [
      "High wind: do not change a trailer tire alone on an exposed shoulder.",
      "If I-80 closes, follow WYDOT instructions before calling a shop.",
    ],
  },
  {
    slug: "sioux-falls",
    name: "Sioux Falls",
    state: "sd",
    stateName: "South Dakota",
    corridors: ["i-90", "i-29"],
    freightContext:
      "Sioux Falls is the I-90 / I-29 hub of the northern plains, with meat, ag, and retail freight. Winter cold and wind cause gelled fuel, frozen DEF, and battery failures.",
    landmarks: ["I-90 / I-29", "North Sioux Falls industrial", "West I-90 plazas"],
    triageTips: [
      "Winter: treat fuel and DEF as the first suspects.",
      "Westbound I-90: share the next town; gaps are long.",
    ],
  },
  {
    slug: "billings",
    name: "Billings",
    state: "mt",
    stateName: "Montana",
    corridors: ["i-90", "i-94"],
    freightContext:
      "Billings is Montana’s freight hub on I-90 and I-94. Long rural miles, winter storms, and energy freight mean a night breakdown can be far from the next shop.",
    landmarks: ["I-90 / I-94", "Lockwood industrial", "West Billings plazas"],
    triageTips: [
      "Rural Montana: send GPS, not just a mile marker.",
      "Winter closures: follow MDT instructions first.",
    ],
  },
];

export function cityPath(city: City): string {
  return `/locations/${city.state}/${city.slug}`;
}

export function getCity(state: string, slug: string): City | undefined {
  return CITIES.find((city) => city.state === state && city.slug === slug);
}

export function getCityByKey(key: string): City | undefined {
  const [state, slug] = key.split("/");
  if (!state || !slug) return undefined;
  return getCity(state, slug);
}

export function matchCities(query: string): City[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return CITIES.filter((city) => {
    const hay = `${city.name} ${city.state} ${city.stateName} ${city.slug}`.toLowerCase();
    return hay.includes(q) || q.includes(city.name.toLowerCase());
  });
}

export function citiesOnCorridor(corridorSlug: string): City[] {
  return CITIES.filter((city) => city.corridors.includes(corridorSlug));
}
