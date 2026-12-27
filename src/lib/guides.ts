export type GuideSection = { heading: string; paragraphs: string[]; bullets?: string[] };

export type Guide = {
  slug: string;
  title: string;
  description: string;
  updated: string;
  readMinutes: number;
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
};

export const GUIDES: Guide[] = [
  {
    slug: "def-derate-5-mph-limp-mode",
    title: "DEF Derate 5 MPH Limp Mode: What to Do Roadside",
    description:
      "What a DEF-related 5 mph derate means on a Class 8 truck, what to check before you cycle the key, and how to brief a mobile diesel tech.",
    updated: "2026-03-12",
    readMinutes: 8,
    sections: [
      {
        heading: "What a 5 mph DEF derate actually is",
        paragraphs: [
          "On most 2010-and-newer heavy diesels, the aftertreatment system must keep NOx in range. If the ECM decides DEF quality, level, dosing, or SCR efficiency is out of range long enough, it starts inducements: first a warning, then a torque cut, then a speed limit that often ends at 5 mph.",
          "A 5 mph derate is not a suggestion. The truck will not pull a grade, merge, or clear an intersection safely. Treat it as a roadside shutdown, not a limp-to-the-next-city plan.",
        ],
      },
      {
        heading: "Safe first checks",
        paragraphs: [
          "Park as far off the travel lane as you can. Set brakes, hazards, and triangles. Then gather facts before you clear codes or add random fluid.",
        ],
        bullets: [
          "Read the dash: DEF level, DEF quality, SCR, or inducement messages.",
          "Note SPN/FMI if the cluster or a scan tool shows them.",
          "Look at DEF tank level and whether the fluid is frozen, contaminated, or empty.",
          "Confirm you did not just fill DEF with diesel, coolant, or water.",
          "Check for recent work on the DEF pump, doser, NOx sensors, or wiring.",
        ],
      },
      {
        heading: "What not to do",
        paragraphs: [
          "Do not keep cycling the key hoping the derate clears. Repeated inducement cycles can lock the countdown. Do not dump diesel exhaust fluid of unknown origin into the tank. Do not unplug NOx sensors to “get home.” That is an emissions tamper and usually makes the next derate worse.",
        ],
      },
      {
        heading: "How to brief the tech",
        paragraphs: [
          "Give engine make and model, DEF level, whether the fluid looks clean, active SPN/FMI, mile marker, and whether the truck is still at 5 mph or already fully inducement-locked. A mobile tech with a scan tool can often find a failed NOx sensor, frozen DEF header, or empty tank faster than a parts-cannon guess.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I drive out of a 5 mph DEF derate?",
        answer:
          "No. At 5 mph the truck is not safe in traffic. Park legally and get a diagnosis. Some inducements only clear after a successful repair and a drive cycle.",
      },
      {
        question: "Will adding DEF always clear the derate?",
        answer:
          "Only if the tank was empty and the rest of the system is healthy. Quality faults, failed sensors, and dosing faults will not clear just because the tank is full.",
      },
    ],
  },
  {
    slug: "forced-dpf-regen-roadside",
    title: "Forced DPF Regen on the Roadside",
    description:
      "When a parked or forced DPF regeneration is appropriate on the shoulder, when it is not, and what a mobile diesel tech needs from you.",
    updated: "2026-04-02",
    readMinutes: 9,
    sections: [
      {
        heading: "Passive, active, and parked regen",
        paragraphs: [
          "A diesel particulate filter traps soot. Highway exhaust heat can burn some of it off passively. When soot load climbs, the ECM runs an active regen by raising exhaust temperature. If that cannot finish, you get a parked or forced regen request.",
          "A forced regen is a controlled high-heat event. It is not a roadside experiment on a dry grass shoulder, under a trailer with a leaky reefer, or in a fuel island.",
        ],
      },
      {
        heading: "When a roadside forced regen is reasonable",
        paragraphs: [
          "A trained tech may run a parked regen if the truck is on a safe, fire-aware surface, coolant and oil temps are in range, there are no active engine faults that inhibit regen, and the soot load is high but the filter is not cracked or oil-soaked.",
        ],
        bullets: [
          "You have a legal, wide pull-off or lot, not a live lane.",
          "No fuel, oil, or DEF leaks under the aftertreatment.",
          "The dash asks for a parked regen and does not show a stop-engine lamp for another reason.",
          "You can stay with the truck for the full cycle, often 30–60 minutes.",
        ],
      },
      {
        heading: "When not to force a regen",
        paragraphs: [
          "Do not force a regen with a coolant leak, low oil, a failed EGT sensor, a cracked DPF, or a truck that is already in a severe derate from DEF or NOx faults. High heat on a damaged filter can start a fire. If the DPF face is glowing, you smell heavy soot, or you see flames, shut down and call emergency services.",
        ],
      },
      {
        heading: "What to tell the tech",
        paragraphs: [
          "Report soot-load percentage if shown, last successful regen, whether you have been idling or running light loads, any SPN/FMI, and whether the truck is derated. Mention cargo: a loaded reefer or hazmat changes where a regen can be done.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I run a parked regen myself on the shoulder?",
        answer:
          "Only if the OEM procedure allows it, the location is safe, and you can monitor the truck. Many fleets require a tech. Never regen next to dry vegetation or spilled fuel.",
      },
      {
        question: "Why did the regen abort?",
        answer:
          "Common causes are a door or PTO interrupt, low fuel, an exhaust leak, failed temperature sensors, or soot load already too high for a normal cycle.",
      },
    ],
  },
  {
    slug: "air-brake-chamber-gladhand-leak-checklist",
    title: "Air Brake Chamber & Gladhand Leak Checklist",
    description:
      "A roadside checklist for air leaks at gladhands, service chambers, spring brakes, and lines before a mobile tech arrives.",
    updated: "2026-02-18",
    readMinutes: 7,
    sections: [
      {
        heading: "Why air leaks strand trucks",
        paragraphs: [
          "Class 8 air brakes need pressure to release spring brakes and to apply service brakes. A leak at a gladhand, chamber diaphragm, slack, or line can drop pressure until the spring brakes drag or lock. That is a breakdown, not a “drive it easy” problem.",
        ],
      },
      {
        heading: "Walk-around checklist",
        paragraphs: [
          "With the truck secured, listen and soap-test if you have solution. Do not crawl under a unit that is only held by air.",
        ],
        bullets: [
          "Gladhands: seals seated, no hiss, trailer lines crossed correctly (service vs emergency).",
          "Gladhand seals: cracked, missing, or packed with ice and grit.",
          "Service chambers: hiss at the clamp band or pushrod boot.",
          "Spring brakes: continuous leak can mean a failed diaphragm or parking-brake issue.",
          "Lines and fittings: rubbed-through hoses at the tractor-trailer gap.",
          "Air dryer purge: a stuck purge can dump pressure and mimic a chamber leak.",
          "Tanks: drain briefly and note oil or water; excess oil points at the compressor.",
        ],
      },
      {
        heading: "If spring brakes start to drag",
        paragraphs: [
          "Stop. Dragging spring brakes heat drums and can start a fire. Cage a brake only if you are trained and the OEM procedure allows it, and only to move the unit a short distance to a safer spot. Tell the tech if any chamber is caged.",
        ],
      },
      {
        heading: "Briefing the tech",
        paragraphs: [
          "Say whether the leak is tractor, trailer, or both; whether pressure builds and holds; and whether ABS or low-air lamps are on. A chamber replacement and a gladhand seal are different calls — the more precise you are, the faster the truck rolls.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I swap gladhand seals myself?",
        answer:
          "If you carry spare seals and the truck is secured, yes. If the leak is at a chamber or you cannot hold pressure, stop and call a tech.",
      },
      {
        question: "Why do gladhands leak more in winter?",
        answer:
          "Cold hardens rubber, ice prevents a full seat, and salt grit cuts seals. Warm the connection if you can do it safely, then reseat.",
      },
    ],
  },
  {
    slug: "cummins-x15-detroit-dd15-roadside-fault-codes",
    title: "Common Cummins X15 & Detroit DD15 Roadside Fault Codes",
    description:
      "How to read SPN/FMI on Cummins X15 and Detroit DD15 trucks, plus common roadside fault families a mobile tech will ask about.",
    updated: "2026-05-09",
    readMinutes: 10,
    sections: [
      {
        heading: "SPN and FMI in plain language",
        paragraphs: [
          "J1939 faults use an SPN (Suspect Parameter Number) for the circuit or value, and an FMI (Failure Mode Identifier) for how it failed. SPN 3251 FMI 0 is not the same repair as SPN 3251 FMI 2. Write both numbers, plus any OEM flash codes on the dash.",
        ],
      },
      {
        heading: "Cummins X15 families you will actually see",
        paragraphs: [
          "X15 roadside calls often cluster around aftertreatment, DEF dosing, EGR, and sensors that fail from heat and vibration. Exact SPNs vary by calibration year, so capture the numbers instead of guessing from a forum list.",
        ],
        bullets: [
          "DEF level, quality, and dosing faults that lead to inducement.",
          "DPF soot load, differential pressure, and regen inhibit faults.",
          "NOx sensor communication or rationality faults.",
          "EGR valve or differential pressure sensor faults.",
          "Coolant temperature, oil pressure, and crankcase pressure stop-engine lamps.",
          "Injector or fuel-rail pressure faults that cause miss, smoke, or derate.",
        ],
      },
      {
        heading: "Detroit DD15 families you will actually see",
        paragraphs: [
          "DD15 trucks commonly derate for aftertreatment, DEF, and one-box aftertreatment sensor issues, plus fuel and air-system faults. Detroit clusters often show a code plus a plain-language message — photograph both.",
        ],
        bullets: [
          "Aftertreatment DEF and SCR efficiency inducements.",
          "DPF ash or soot messages after missed regens.",
          "NOx and temperature sensor faults on the one-box.",
          "Fuel doser or hydrocarbon doser faults that abort regen.",
          "Coolant, oil, and crankcase pressure protection faults.",
          "Air compressor or air-system faults that also light ABS or low-air lamps.",
        ],
      },
      {
        heading: "What a mobile tech needs",
        paragraphs: [
          "Engine make, model, and serial if you can get it; active and inactive codes; whether the lamp is amber or red; whether the truck is derated; and what changed just before the fault (fuel stop, DEF fill, regen, jump start). Do not clear codes before the tech scans unless a red stop-engine condition requires shutdown.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should I clear codes to get moving?",
        answer:
          "No. Clearing codes hides the evidence and can restart an inducement timer. Capture the codes, then call for diagnosis.",
      },
      {
        question: "Are Cummins and Detroit codes interchangeable?",
        answer:
          "Both use J1939 SPN/FMI, but OEM descriptions and repair paths differ. Always tell the tech which engine is in the truck.",
      },
    ],
  },
  {
    slug: "mobile-diesel-callout-cost-2026",
    title: "What a 24/7 Mobile Diesel Callout Costs in 2026",
    description:
      "Typical 2026 cost ranges for after-hours mobile diesel callouts, trip charges, diagnostics, and common roadside repairs — without fake shop quotes.",
    updated: "2026-06-01",
    readMinutes: 8,
    sections: [
      {
        heading: "How roadside diesel is usually billed",
        paragraphs: [
          "Most 24/7 mobile diesel invoices have a trip or callout charge, a labor rate, parts, and sometimes a night, weekend, or holiday premium. Mileage beyond a base radius is extra. A tech who drives 70 miles each way will not bill like a shop two exits away.",
        ],
      },
      {
        heading: "Typical 2026 ranges",
        paragraphs: [
          "These are planning ranges for US Class 8 roadside work, not a quote from any listed shop. Local labor markets, weather, and cargo type move the number.",
        ],
        bullets: [
          "After-hours callout / trip: often about $150–$350 before labor.",
          "Diagnostic time with a scan tool: often about $150–$250 per hour.",
          "Night, weekend, or holiday labor: commonly 1.25× to 1.5× day rate.",
          "Gladhand seal or minor air leak: often a few hundred dollars all-in if the tech is already close.",
          "Drive or trailer tire on the shoulder: tire price plus service; a steer tire is a safety item, not a patch job.",
          "Forced regen or DEF diagnosis: diagnostic plus any sensors, filters, or fluid.",
          "Heavy tow of a loaded tractor-trailer: often four figures once recovery and mileage start.",
        ],
      },
      {
        heading: "What drives the bill up",
        paragraphs: [
          "Remote mile markers, mountain or desert recoveries, hazmat, a loaded reefer that must stay cold, waiting time at a closed gate, and a second truck for a tire or chamber all add cost. Giving the tech accurate location, codes, and cargo notes is the cheapest thing you can do.",
        ],
      },
      {
        heading: "Fleet and owner-operator tips",
        paragraphs: [
          "Ask whether the callout is waived if you approve the repair. Get a not-to-exceed for diagnostics. Photograph the dash and the failed part. For fleets, keep a breakdown packet: unit number, engine, aftertreatment notes, and preferred vendors by corridor.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why is the night callout higher than a shop visit?",
        answer:
          "The tech is rolling a service truck, often with a helper, outside shop hours, to a live roadside. Trip time and risk are part of the price.",
      },
      {
        question: "Does MobileDieselFinder set repair prices?",
        answer:
          "No. This guide is a planning range. The responding shop sets the invoice. Founding listings on this directory are not a price quote.",
      },
    ],
  },
  {
    slug: "reefer-unit-shutdown-roadside-checklist",
    title: "Reefer Unit Shutdown Roadside Checklist",
    description:
      "What to check when a Thermo King or Carrier reefer shuts down or loses cooling, and how to brief a mobile reefer tech without risking the load.",
    updated: "2026-07-14",
    readMinutes: 8,
    sections: [
      {
        heading: "Cargo first, then the unit",
        paragraphs: [
          "A reefer shutdown is a cargo emergency. Note the setpoint, box temperature, commodity, and how long the unit has been off. Produce, dairy, meat, and pharma have different clocks. If the load is already out of range, call dispatch and the receiver while you work the checklist.",
        ],
      },
      {
        heading: "Roadside checklist",
        paragraphs: [
          "Secure the truck. Do not open the doors repeatedly — every opening dumps cold air.",
        ],
        bullets: [
          "Is the unit switched on, and is the tractor or reefer battery voltage healthy?",
          "Fuel level in the reefer tank — empty tanks are still a top cause of shutdowns.",
          "Any alarm codes on the controller? Photograph them.",
          "Belt, coolant, and oil leaks under the unit.",
          "Evaporator fans running? Ice or debris blocking airflow?",
          "Door seals and chute closed?",
          "For standby-capable units: is shore power available and actually live?",
        ],
      },
      {
        heading: "What not to do",
        paragraphs: [
          "Do not keep resetting a unit that trips immediately. Do not add random refrigerant. Do not open the box to “check the load” every five minutes. Do not assume a tractor no-start and a reefer no-cool are the same repair.",
        ],
      },
      {
        heading: "Briefing the tech",
        paragraphs: [
          "Say Thermo King or Carrier, model if known, alarm codes, fuel level, box temp vs setpoint, commodity, and whether the unit runs on diesel, electric standby, or both. A reefer tech and a tractor tech are not always the same person.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can a tractor mobile diesel tech fix a reefer?",
        answer:
          "Some can handle fuel, belts, and batteries. Alarm codes, refrigerant, and controller faults usually need a reefer tech. Ask dispatch to send the right truck.",
      },
      {
        question: "How long can a loaded reefer sit off?",
        answer:
          "It depends on insulation, ambient temperature, commodity, and starting pulp temp. Treat any shutdown as urgent and keep doors closed.",
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
