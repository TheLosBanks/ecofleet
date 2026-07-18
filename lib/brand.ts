// Single source of truth for EcoFleet. Pulled from their official Brand Brief,
// Brand Guidelines, and Website Architecture Guide.

export const BRAND = {
  name: "EcoFleet",
  legalName: "EcoFleet",
  primaryMessage: "Fleet Operations, Simplified.",
  promise: "One Partner. One System. Simplified Fleet Operations.",
  position: "Fleet Operations Partner",
  // Placeholders: swap for real details when the client provides them.
  phone: "(555) 555-0100",
  phoneHref: "tel:+15555550100",
  email: "hello@ecofleet.com",
} as const;

export const SITE_URL = "https://ecofleet-mockup.vercel.app";

// Official palette (exact hex from the guidelines).
export const COLORS = {
  blue: "#1F4C8F",
  orange: "#F58245",
  charcoal: "#1A1A1A",
  lightGray: "#E9ECEF",
} as const;

export const NAV = [
  { label: "About", href: "/about" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Resources", href: "/resources" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;

// The EcoFleet System™ is the spine of the brand.
export const SYSTEM = [
  {
    key: "CLEAN",
    focus: "Vehicle appearance, readiness, and presentation.",
    services: ["Fleet Washing", "Detailing", "Appearance Programs", "On-Site Washing"],
    outcome: "Consistent vehicle presentation and operational readiness.",
  },
  {
    key: "MAINTAIN",
    focus: "Vehicle reliability, uptime, and lifecycle management.",
    services: ["Preventive Maintenance", "Corrective Maintenance", "Warranty Coordination", "Vehicle Inspections"],
    outcome: "Higher uptime and reduced operational disruption.",
  },
  {
    key: "SUPPORT",
    focus: "Coordination, reporting, and operational visibility.",
    services: ["Fueling Operations", "Staffing Support", "Reporting & Analytics", "Operational Consulting"],
    outcome: "Improved accountability, efficiency, and visibility.",
  },
] as const;

export const WHY = [
  {
    title: "Integrated Fleet Operations",
    body: "Multiple operational functions delivered through one coordinated system.",
  },
  {
    title: "Embedded Partnership",
    body: "We operate as an extension of your team, not another vendor.",
  },
  {
    title: "Built for Scale",
    body: "Support across multiple locations, fleet types, and operational environments.",
  },
  {
    title: "Technology & Visibility",
    body: "Reporting, transparency, and operational intelligence built into every program.",
  },
] as const;

export const METRICS = [
  "Uptime Performance",
  "Downtime Trends",
  "Service Completion Rates",
  "Operational Efficiency",
  "Fleet Readiness",
  "Program Performance",
] as const;

// R3 (Kristin): exact six industries, each with an icon key.
export const INDUSTRIES = [
  { icon: "plane", name: "Airports & Aviation", body: "Mission-critical environments where uptime, appearance, and continuity matter." },
  { icon: "city", name: "Municipal & Public Works", body: "Public-sector fleets requiring accountability, efficiency, and consistency." },
  { icon: "health", name: "Healthcare Systems", body: "Transportation operations supporting patient care and facility performance." },
  { icon: "grad", name: "Higher Education", body: "Fleet systems serving students, faculty, and visitors across campus." },
  { icon: "parking", name: "Parking & Mobility", body: "Shuttle and mobility operations where reliability shapes every trip." },
  { icon: "building", name: "Commercial Real Estate", body: "Property and facilities fleets that keep portfolios running smoothly." },
] as const;
