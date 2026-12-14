/** Shared business & site configuration for Granite Bay / Twin Rivers Fence */
export const site = {
  name: "Twin Rivers Fence",
  localName: "Granite Bay Fencing by Twin Rivers Fence",
  searchName: "Granite Bay Fence Company",
  domain: "https://granitebayfencing.com",
  phoneDisplay: "(916) 906-2254",
  phoneTel: "+19169062254",
  license: "1089233",
  email: null,
  yearsExperience: 40,
  hoursDisplay: "Monday–Friday 8:00 AM–5:00 PM",
  openingHours: ["Mo-Fr 08:00-17:00"],
  priceRange: "$$",
  parentUrl: "https://twinriversfence.com/",
  googleReviewsUrl: "https://maps.app.goo.gl/rXBxsJXV2E6Z3Luu6",
  googleMapsUrl: "https://maps.google.com/maps?cid=6217874961313686833",
  googlePlaceId: "ChIJlW37VwfovIURMeXlZlVUSlY",
  googleWriteReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJlW37VwfovIURMeXlZlVUSlY",
  googleMapsEmbedUrl: "https://maps.google.com/maps?cid=6217874961313686833&hl=en&z=11&output=embed",
  address: {
    locality: "Granite Bay",
    region: "CA",
    country: "US",
  },
  geo: { latitude: 38.7632, longitude: -121.1638 },
  areaServed: [
    "Granite Bay",
    "Loomis",
  ],
  socialSameAs: [
    "https://twinriversfence.com/",
    "https://grassvalleyfencing.com/",
    "https://elkgrovefencing.com/",
    "https://folsomfencing.com/",
    "https://rocklinfencing.com/",
    "https://rosevillefencingca.com/",
    "https://maps.app.goo.gl/rXBxsJXV2E6Z3Luu6",
  ],
  ogImage: "https://granitebayfencing.com/og-cover.jpg",
  themeColor: "#e7f5fd",
  turnstileSiteKey: String(process.env.TURNSTILE_SITE_KEY || "").trim(),
  schemaDescription:
    "Granite Bay fence company for estate lots, ranch lines, ornamental iron, pool fencing, and custom driveway gates. Twin Rivers Fence serves Granite Bay and Placer County, CA.",
};

export const fenceNavItems = [
  {
    "href": "/fence-types/",
    "label": "All Fence Types"
  },
  {
    "href": "/wood-fencing/",
    "label": "Wood Fencing"
  },
  {
    "href": "/vinyl-fencing/",
    "label": "Vinyl Fencing"
  },
  {
    "href": "/metal-fencing/",
    "label": "Metal Fencing"
  },
  {
    "href": "/chain-link-fencing/",
    "label": "Chain Link Fencing"
  },
  {
    "href": "/temporary-fencing/",
    "label": "Temporary Fencing"
  },
  {
    "href": "/fence-types/redwood-fence/",
    "label": "Redwood Fence"
  },
  {
    "href": "/fence-types/cedar-fence/",
    "label": "Cedar Fence"
  },
  {
    "href": "/fence-types/privacy-fence/",
    "label": "Privacy Fence"
  },
  {
    "href": "/fence-types/horizontal-fence/",
    "label": "Horizontal Fence"
  },
  {
    "href": "/fence-types/pool-fence/",
    "label": "Pool Fence"
  },
  {
    "href": "/fence-types/ornamental-iron-fence/",
    "label": "Ornamental Iron"
  },
  {
    "href": "/fence-types/aluminum-fence/",
    "label": "Aluminum Fence"
  },
  {
    "href": "/fence-types/security-fence/",
    "label": "Security Fence"
  },
  {
    "href": "/fence-types/dog-fence/",
    "label": "Dog Fence"
  },
  {
    "href": "/fence-types/hoa-fence/",
    "label": "HOA Fence"
  },
  {
    "href": "/fence-types/ranch-fence/",
    "label": "Ranch Fence"
  },
  {
    "href": "/fence-types/agricultural-fence/",
    "label": "Agricultural Fence"
  }
];

export const gateNavItems = [
  {
    "href": "/gates/",
    "label": "All Gates"
  },
  {
    "href": "/custom-gates/",
    "label": "Custom Gates"
  },
  {
    "href": "/gates/driveway-gates/",
    "label": "Driveway Gates"
  },
  {
    "href": "/gates/automatic-gates/",
    "label": "Automatic Gates"
  },
  {
    "href": "/gates/wood-gates/",
    "label": "Wood Gates"
  },
  {
    "href": "/gates/iron-gates/",
    "label": "Iron Gates"
  },
  {
    "href": "/gates/gate-repair/",
    "label": "Gate Repair"
  }
];

export const deckNavItems = [
  {
    "href": "/decks/",
    "label": "All Decks"
  },
  {
    "href": "/decks/wood-deck/",
    "label": "Wood Decks"
  },
  {
    "href": "/decks/composite-deck/",
    "label": "Composite Decks"
  },
  {
    "href": "/decks/redwood-deck/",
    "label": "Redwood Decks"
  },
  {
    "href": "/decks/deck-railing/",
    "label": "Deck Railing"
  },
  {
    "href": "/decks/pergola/",
    "label": "Pergolas"
  },
  {
    "href": "/decks/deck-repair/",
    "label": "Deck Repair"
  }
];

export const patioNavItems = [
  {
    "href": "/patios/",
    "label": "All Patios"
  },
  {
    "href": "/patios/concrete-patio/",
    "label": "Concrete Patios"
  },
  {
    "href": "/patios/paver-patio/",
    "label": "Paver Patios"
  },
  {
    "href": "/patios/stamped-concrete-patio/",
    "label": "Stamped Concrete"
  },
  {
    "href": "/patios/stone-patio/",
    "label": "Stone Patios"
  },
  {
    "href": "/patios/patio-cover/",
    "label": "Patio Covers"
  },
  {
    "href": "/patios/patio-repair/",
    "label": "Patio Repair"
  }
];

export const serviceNavItems = [
  {
    "href": "/services/",
    "label": "All Services"
  },
  {
    "href": "/services/fence-installation/",
    "label": "Fence Installation"
  },
  {
    "href": "/fence-repair/",
    "label": "Fence Repair"
  },
  {
    "href": "/services/fence-replacement/",
    "label": "Fence Replacement"
  },
  {
    "href": "/services/emergency-fence-repair/",
    "label": "Emergency Fence Repair"
  },
  {
    "href": "/services/fence-staining/",
    "label": "Fence Staining"
  },
  {
    "href": "/services/fence-maintenance/",
    "label": "Fence Maintenance"
  },
  {
    "href": "/services/residential-fencing/",
    "label": "Residential Fencing"
  },
  {
    "href": "/commercial-fencing/",
    "label": "Commercial Fencing"
  },
  {
    "href": "/temporary-fence-rental/",
    "label": "Temporary Fence Rental"
  },
  {
    "href": "/services/fence-removal/",
    "label": "Fence Removal"
  },
  {
    "href": "/services/storm-damage-fence-repair/",
    "label": "Storm Damage Fence Repair"
  },
  {
    "href": "/services/fence-inspections/",
    "label": "Fence Inspections"
  },
  {
    "href": "/services/fence-consultation/",
    "label": "Fence Consultation"
  },
  {
    "href": "/services/hoa-fence-installation/",
    "label": "HOA Fence Installation"
  }
];

export const areasNavItems = [
  { href: "/service-areas/", label: "All Areas" },
  { href: "/", label: "Granite Bay" },
  { href: "https://rocklinfencing.com/", label: "Rocklin" },
  { href: "https://rosevillefencingca.com/", label: "Roseville" },
  { href: "/service-areas/loomis/", label: "Loomis" },
  { href: "/service-areas/lincoln/", label: "Lincoln" },
  { href: "https://folsomfencing.com/", label: "Folsom" },
  { href: "/service-areas/el-dorado-hills/", label: "El Dorado Hills" },
];

export const toolsNavItems = [
  { href: "/calculators/fence-quote/", label: "Fence Quote" },
  { href: "/resources/fence-cost-guide/", label: "Fence Cost Guide" },
  { href: "/calculators/fence-material-calculator/", label: "Material Calculator" },
  { href: "/calculators/post-calculator/", label: "Post Calculator" },
  { href: "/calculators/concrete-calculator/", label: "Concrete Calculator" },
  { href: "/calculators/", label: "All Tools" },
];

export const nav = [
  { href: "/services/", label: "Services", dropdown: "services" },
  { href: "/fence-types/", label: "Fencing", dropdown: "fencing" },
  { href: "/gates/", label: "Gates", dropdown: "gates" },
  { href: "/commercial-fencing/", label: "Commercial" },
  { href: "/service-areas/", label: "Areas", dropdown: "areas" },
  { href: "/resources/", label: "Resources" },
  { href: "/blog/", label: "Blog" },
  { href: "/#contact", label: "Quote" },
];

export const footerColumns = [
  {
    title: "Services",
    links: [
      { href: "/services/fence-installation/", label: "Fence Installation" },
      { href: "/fence-repair/", label: "Fence Repair" },
      { href: "/services/fence-replacement/", label: "Fence Replacement" },
      { href: "/wood-fencing/", label: "Wood Fence Contractors" },
      { href: "/temporary-fence-rental/", label: "Temporary Fence Rental" },
      { href: "/custom-gates/", label: "Gate Installation" },
      { href: "/gates/automatic-gates/", label: "Motorized Gates" },
      { href: "/gates/gate-repair/", label: "Gate Repair" },
    ],
  },
  {
    title: "Fence Types",
    links: [
      { href: "/wood-fencing/", label: "Wood Fencing" },
      { href: "/fence-types/redwood-fence/", label: "Redwood Fence" },
      { href: "/fence-types/privacy-fence/", label: "Privacy Fence" },
      { href: "/vinyl-fencing/", label: "Vinyl Fencing" },
      { href: "/fence-types/ornamental-iron-fence/", label: "Ornamental Iron" },
      { href: "/fence-types/ranch-fence/", label: "Ranch Fence" },
    ],
  },
  {
    title: "Granite Bay Area",
    links: [
      { href: "/", label: "Granite Bay" },
      { href: "/fence-types/hoa-fence/", label: "HOA Fencing" },
      { href: "/fence-types/pool-fence/", label: "Pool Fence" },
      { href: "/gates/driveway-gates/", label: "Driveway Gates" },
      { href: "/commercial-fencing/", label: "Commercial" },
      { href: "/faq/", label: "FAQ" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "https://twinriversfence.com/", label: "Twin Rivers Fence" },
      { href: "/resources/fence-cost-guide/", label: "Fence Cost Guide" },
      { href: "/resources/fence-cost-guide/", label: "Fence Cost Guide" },
      { href: "/blog/", label: "Fence Blog" },
      { href: "/resources/", label: "All Guides" },
      { href: "/privacy/", label: "Privacy" },
      { href: "/terms/", label: "Terms" },
    ],
  },
];
