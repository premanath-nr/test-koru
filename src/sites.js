// One independent industry site per country. Used by routing, region switcher, and lib/seo.js sitemaps.
const page = (slug, title, lead) => ({
  path: slug === "home" ? "/" : `/${slug}`,
  slug,
  title,
  lead,
});

export const REGIONS = [
  {
    id: "us",
    code: "us",
    flag: "🇺🇸",
    name: "United States",
    locale: "en-US",
    currency: "USD",
    brand: "Northgate Medical Center",
    sector: "Hospital Management",
    pages: [
      page("home", "Hospital Home", "Integrated clinical care, emergency trauma, and physician scheduling."),
      page("about", "About Hospital", "Non-profit academic medical center serving families since 1962."),
      page("departments", "Medical Departments", "Cardiology, neurology, orthopedics, pediatrics, and oncology."),
      page("doctors", "Doctors Directory", "Board-certified specialists across our Boston and Chicago campuses."),
      page("doctor-profiles", "Doctor Profiles", "Detailed physician credentials, publications, and accepted insurance."),
      page("services", "Medical Services", "3T MRI diagnostics, outpatient surgical suites, and cardiac rehab."),
      page("appointments", "Appointment Booking", "Book specialist consultations and diagnostic slots online."),
      page("register", "Patient Registration", "Onboard new patient demographics and insurance coverage."),
      page("contact", "Contact Hospital", "Reach admitting, emergency triage, and campus desks."),
      page("metrics", "Tag Metric Evidence", "Versions of every tag fired on this US page."),
    ],
  },
];
