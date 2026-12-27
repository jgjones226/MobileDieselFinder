export type Service = {
  slug: string;
  name: string;
  short: string;
  keywords: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "roadside-dispatch",
    name: "24/7 Roadside Dispatch",
    short: "Night, weekend, and holiday callouts for tractors and trailers.",
    keywords: ["roadside", "dispatch", "24/7", "emergency", "breakdown"],
  },
  {
    slug: "dpf-def-regen",
    name: "DPF/DEF & Forced Regen",
    short: "Derates, DEF quality faults, parked and forced DPF regenerations.",
    keywords: ["dpf", "def", "regen", "derate", "scr", "limp"],
  },
  {
    slug: "engine-diagnostics",
    name: "Engine Diagnostics / SPN-FMI",
    short: "On-site scan tools for Cummins, Detroit, Paccar, Volvo, and CAT.",
    keywords: ["diagnostics", "spn", "fmi", "fault", "code", "check engine"],
  },
  {
    slug: "semi-tire-wheel",
    name: "Semi Tire & Wheel",
    short: "Steer, drive, and trailer tire replacement on the shoulder or yard.",
    keywords: ["tire", "tyre", "wheel", "blowout", "flat"],
  },
  {
    slug: "air-brakes",
    name: "Air Brakes & Chambers",
    short: "Gladhands, chambers, slack adjusters, valves, and air leaks.",
    keywords: ["brake", "air", "chamber", "gladhand", "slack"],
  },
  {
    slug: "reefer-repair",
    name: "Reefer Unit Repair",
    short: "Thermo King and Carrier shutdowns, alarms, and no-cool calls.",
    keywords: ["reefer", "refrigerated", "thermo king", "carrier", "no cool"],
  },
  {
    slug: "hydraulics-liftgate",
    name: "Hydraulics & Liftgate",
    short: "Wet kits, liftgates, and hydraulic leaks that stop a delivery.",
    keywords: ["hydraulic", "liftgate", "wet kit", "pto"],
  },
  {
    slug: "jump-fuel",
    name: "Jump Start & Fuel Delivery",
    short: "Dead batteries, gelled fuel, and emergency diesel delivery.",
    keywords: ["jump", "battery", "fuel", "diesel delivery", "gel"],
  },
  {
    slug: "heavy-towing",
    name: "Heavy Towing",
    short: "Class 8 wrecker and rotator support when the truck cannot roll.",
    keywords: ["tow", "towing", "wrecker", "rotator", "recovery"],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export function matchServices(query: string): Service[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return SERVICES.filter(
    (service) =>
      service.name.toLowerCase().includes(q) ||
      service.slug.includes(q) ||
      service.keywords.some((keyword) => keyword.includes(q) || q.includes(keyword)),
  );
}
