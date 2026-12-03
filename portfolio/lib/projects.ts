// Your projects. The order here is the order on the site (newest first works well).
//
// To add a project:
//   1. Put screenshots in  public/work/<slug>/  (e.g. cover.jpg, 1.jpg, 2.jpg). 1440px wide JPEGs are ideal.
//   2. Copy the Pixvora entry below, change the fields, and point the images at your files.
//   3. Save. The home page, the Work index and a case-study page at /work/<slug> update automatically.

export interface Shot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  /** One line for the project index, e.g. "Stock photo platform". */
  type: string;
  year: string;
  client: string;
  /** One or two sentences: what it is and who it's for. */
  summary: string;
  role: string[];
  /** Two or three short labels shown on the project card, e.g. "UX/UI design". */
  tags: string[];
  stack: string[];
  cover: Shot;
  /** Case-study sections. Keep each to a short paragraph. */
  brief: string;
  approach: string;
  result: string;
  gallery: Shot[];
  /** Optional link to the live site. */
  url?: string;
}

export const projects: Project[] = [
  {
    slug: "uppradhan-chai",
    title: "Uppradhan Chai",
    type: "Chai cafe franchise",
    year: "2026",
    client: "Uppradhan Chai Hospitality Pvt. Ltd.",
    summary: "Website for Uppradhan Chai, a Mumbai kulhad chai cafe chain, built to show the menu and turn visitors into franchise partners.",
    tags: ["UX/UI design", "Web development", "SEO"],
    role: ["Web design", "Front-end development", "SEO setup"],
    stack: ["HTML", "CSS", "JavaScript"],
    cover: { src: "/work/uppradhan-chai/home.jpg", alt: "Uppradhan Chai home page: illustrated heritage hero with the brand crest and a kulhad cup", width: 1440, height: 900 },
    brief:
      "Uppradhan Chai sells two things: a cup of kulhad chai and the chance to open an outlet. The site had to feel like the brand (warm, traditional, a little bit grand) while making the franchise case clearly enough that a would-be partner could go from the home page to an application in a few clicks.",
    approach:
      "I built the look around the brand's gold-and-cream heritage artwork and wrote the headings in the Hinglish the brand speaks in. The menu page has a live search and category filters (chai patti packs, signature chai, bakery, snacks, cold drinks and lassi). The franchise page lays out the plans and a five-step roadmap from enquiry to opening, and every page keeps Facebook, Instagram and WhatsApp one tap away.",
    result:
      "Six pages (home, menu, about, franchise, gallery and contact), responsive from phones to wide screens, with search-friendly titles and descriptions on every page.",
    url: "https://www.uppradhanchai.in/",
    gallery: [
      { src: "/work/uppradhan-chai/brews.jpg", alt: "Home: outlet and profit figures above the signature kulhad brews", width: 1440, height: 900 },
      { src: "/work/uppradhan-chai/menu.jpg", alt: "Menu: search box and category filters", width: 1440, height: 900 },
      { src: "/work/uppradhan-chai/franchise.jpg", alt: "Franchise: the opportunity for local entrepreneurs", width: 1440, height: 900 },
      { src: "/work/uppradhan-chai/mobile.jpg", alt: "Home, menu and franchise pages on a phone", width: 1440, height: 1000 },
      { src: "/work/uppradhan-chai/gallery.jpg", alt: "Gallery: outlet openings, chai brewing and the signature pour", width: 1440, height: 900 },
    ],
  },
  {
    slug: "mukhiya-chai",
    title: "Mukhiya Chai",
    type: "Kulhad chai brand",
    year: "2025",
    client: "Mukhiya Chai",
    summary: "Website for Mukhiya Chai, a kulhad chai brand from Pune, presenting its products and its franchise model, with an application form and admin back end.",
    tags: ["UX/UI design", "Web development", "Back end"],
    role: ["Web design", "Front-end development", "Back-end development"],
    stack: ["HTML", "CSS", "JavaScript", "PHP"],
    cover: { src: "/work/mukhiya-chai/home.jpg", alt: "Mukhiya Chai home page: kulhad chai glasses, a brass kettle and the brand logo", width: 1440, height: 900 },
    brief:
      "Mukhiya Chai wanted a site that sells the taste of traditional kulhad chai and, just as importantly, brings in franchise enquiries. Visitors needed to see the full product range, understand the investment, and apply without picking up the phone.",
    approach:
      "Warm photography and the brand's orange carry the design. The products page groups the menu into chai varieties, snacks and seasonal specials with quick filters. The franchise page explains why to choose the brand, breaks down the investment, walks through a six-step application process and ends in an application form. A floating WhatsApp button stays on every page for quick questions.",
    result:
      "Five pages (home, about, franchise, products and contact) that work on phones and desktops, plus a small PHP back end with an admin dashboard where the team reviews franchise applications.",
    url: "https://mukhiyachai.com/",
    gallery: [
      { src: "/work/mukhiya-chai/franchise.jpg", alt: "Franchise: call to apply, then why choose Mukhiya Chai", width: 1440, height: 900 },
      { src: "/work/mukhiya-chai/products.jpg", alt: "Products: the premium chai collection with category filters", width: 1440, height: 900 },
      { src: "/work/mukhiya-chai/process.jpg", alt: "Franchise application process, step by step", width: 1440, height: 900 },
      { src: "/work/mukhiya-chai/mobile.jpg", alt: "Home, products and franchise pages on a phone", width: 1440, height: 1000 },
      { src: "/work/mukhiya-chai/products-home.jpg", alt: "Home: about the brand and the signature products", width: 1440, height: 900 },
    ],
  },
  {
    slug: "pixvora",
    title: "Pixvora",
    type: "Stock photo platform",
    year: "2026",
    client: "Pixvora",
    summary: "A curated library of free, high-resolution photos, designed to feel calm and to get people from search to download in seconds.",
    tags: ["UX/UI design", "Design system", "Development"],
    role: ["UX & interface design", "Design system", "Front-end development"],
    stack: ["Next.js 16", "React 19", "TypeScript", "CSS tokens"],
    cover: { src: "/work/pixvora/home.jpg", alt: "Pixvora home page: search bar, trending tags and a strip of photos", width: 1440, height: 900 },
    brief:
      "Stock photo sites tend to bury the photos under ads, upsells and crowded grids. Pixvora needed the opposite: a quiet, premium library where search is the first thing you see and every photo page answers one question, can I use this?",
    approach:
      "I started with a small design system (slate and white, one green accent, Inter, generous spacing) and built every page from the same tokens. Search sits at the centre of the home page. The Explore page filters instantly by subject, category and orientation, and suggests alternatives when nothing matches. Each photo page keeps the download, resolution and licence in a single panel next to the image.",
    result:
      "Home, Explore, pricing, about, contact and 24 photo pages, all statically generated. Images are optimised and lazy-loaded, every control works from the keyboard with visible focus, motion respects reduced-motion settings, and layouts hold from 375px phones to wide desktops.",
    gallery: [
      { src: "/work/pixvora/explore.jpg", alt: "Explore: category filters, orientation filter and a masonry photo grid", width: 1440, height: 900 },
      { src: "/work/pixvora/detail.jpg", alt: "Photo page: large image with download and licence panel", width: 1440, height: 900 },
      { src: "/work/pixvora/mobile.jpg", alt: "Home, photo and Explore pages on a phone", width: 1440, height: 1000 },
      { src: "/work/pixvora/pricing.jpg", alt: "Pricing: three plans with a licensing FAQ below", width: 1440, height: 900 },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** The next project in the list, or undefined when there is only one. */
export function nextProject(slug: string): Project | undefined {
  if (projects.length < 2) return undefined;
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}

/**
 * Work that is not ready for a case study yet. Shown on the Work grid as "in progress" cards,
 * without screenshots or a case-study page. Move an entry into `projects` once it has screenshots.
 */
export interface Upcoming {
  title: string;
  type: string;
  status: string;
  url?: string;
}

export const upcoming: Upcoming[] = [
  // TODO: add the real product name and a one-line description.
  { title: "SaaS platform", type: "SaaS web app", status: "In progress · launching January 2027" },
  // The live site was offline when this was added (Dec 2026); add screenshots and a case study once it's back up.
  { title: "TownKart", type: "Online store", status: "Coming back soon", url: "https://townkart.store/" },
];
