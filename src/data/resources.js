// Resources page mock data: categories and links match the Figma Resources page.
// `url` is the real link (href); `label` is the short text shown under each name.
// Links marked TODO: confirm against the old site (bccav.ca/resources-for-new-immigrants).

export const resources = [
  {
    id: 1,
    category: "Housing & rentals",
    links: [
      {
        id: "craigslist",
        name: "Craigslist Victoria",
        url: "https://victoria.craigslist.org",
        label: "victoria.craigslist.org",
      },
      {
        id: "fb-marketplace",
        name: "Facebook Marketplace",
        url: "https://www.facebook.com/marketplace",
        label: "facebook.com/marketplace",
      },
      {
        id: "kijiji",
        name: "Kijiji",
        url: "https://www.kijiji.ca",
        label: "kijiji.ca",
      },
      {
        id: "airbnb",
        name: "Airbnb (short stays)",
        url: "https://www.airbnb.ca",
        label: "airbnb.ca",
      },
    ],
  },
  {
    id: 2,
    category: "Jobs",
    links: [
      {
        id: "workbc",
        name: "WorkBC job board",
        url: "https://www.workbc.ca",
        label: "workbc.ca",
      },
      {
        id: "bc-public-service",
        name: "BC Public Service jobs",
        url: "https://www2.gov.bc.ca/gov/content/careers-myhr",
        label: "gov.bc.ca",
      }, // TODO: confirm link
      {
        id: "bcjobs",
        name: "BCjobs",
        url: "https://www.bcjobs.ca",
        label: "bcjobs.ca",
      },
    ],
  },
  {
    id: 3,
    category: "Groceries",
    links: [
      {
        id: "walmart",
        name: "Walmart (Uptown, Langford, Hillside)",
        url: "https://www.walmart.ca",
        label: "walmart.ca",
      },
      {
        id: "superstore",
        name: "Real Canadian Superstore",
        url: "https://www.realcanadiansuperstore.ca",
        label: "realcanadiansuperstore.ca",
      },
      {
        id: "costco",
        name: "Costco",
        url: "https://www.costco.ca",
        label: "costco.ca",
      },
    ],
  },
  {
    id: 4,
    category: "Health",
    links: [
      {
        id: "clinics",
        name: "Hospitals & health clinics",
        url: "#",
        label: "gov.bc.ca directory",
      }, // TODO: copy the link from the old site
      {
        id: "msp",
        name: "Health cards & MSP",
        url: "https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/msp",
        label: "gov.bc.ca",
      },
    ],
  },
  {
    id: 5,
    category: "Phone & internet",
    links: [
      {
        id: "fido",
        name: "Fido",
        url: "https://www.fido.ca",
        label: "fido.ca",
      },
      {
        id: "bell",
        name: "Bell",
        url: "https://www.bell.ca",
        label: "bell.ca",
      },
      {
        id: "rogers",
        name: "Rogers",
        url: "https://www.rogers.com",
        label: "rogers.com",
      },
      {
        id: "telus",
        name: "Telus",
        url: "https://www.telus.com",
        label: "telus.com",
      },
      {
        id: "shaw",
        name: "Shaw",
        url: "https://www.shaw.ca",
        label: "shaw.ca",
      },
    ],
  },
  {
    id: 6,
    category: "Government services",
    links: [
      {
        id: "service-canada",
        name: "Service Canada",
        url: "https://www.canada.ca/en/employment-social-development/corporate/portfolio/service-canada.html",
        label: "canada.ca",
      },
      {
        id: "cra",
        name: "Canada Revenue Agency",
        url: "https://www.canada.ca/en/revenue-agency.html",
        label: "canada.ca",
      },
      {
        id: "ircc",
        name: "Immigration & citizenship (IRCC)",
        url: "https://www.canada.ca/en/immigration-refugees-citizenship.html",
        label: "canada.ca",
      },
    ],
  },
  {
    id: 7,
    category: "Study",
    links: [
      {
        id: "bc-schools",
        name: "Find a BC college or university",
        url: "#",
        label: "gov.bc.ca",
      }, // TODO: copy the link from the old site
    ],
  },
  {
    id: 8,
    category: "Community & faith",
    links: [
      {
        id: "bccav-group",
        name: "BCCAV Facebook group",
        url: "#",
        label: "facebook.com/groups",
      }, // TODO: add the group link
      { id: "mosques", name: "Mosques in Victoria", url: "#", label: "List" }, // TODO: copy the link from the old site
      {
        id: "temples",
        name: "Hindu temples in Victoria",
        url: "#",
        label: "List",
      }, // TODO: copy the link from the old site
    ],
  },
];
