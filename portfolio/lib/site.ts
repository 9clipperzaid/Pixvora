// Studio details used across the site. Replace the TODO values before sharing.
export const site = {
  name: "Pixvora Studio",
  description: "Independent web design and development studio. Fast, considered websites for brands, creators and small teams.",
  email: "hello@example.com", // TODO: your real email
  availability: "Available for new projects", // e.g. "Booking from February 2027"
  location: "Remote, working worldwide",
  socials: [
    // TODO: your real profile links (remove any you don't use)
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "GitHub", href: "https://github.com/" },
    { label: "Instagram", href: "https://www.instagram.com/pixvorastudio_/" },
  ],
};

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// Each heading is split into a plain part (a) and an italic serif part (b).
export const services = [
  { title: "Websites", a: "Marketing", b: "websites", text: "Marketing sites, portfolios and landing pages, designed and built end to end. I write the structure, design the pages and ship the code." },
  { title: "Web apps", a: "Web", b: "apps", text: "Product interfaces with search, filtering, accounts and dashboards, built in React and Next.js and tested on real devices." },
  { title: "Design systems", a: "Design", b: "systems", text: "Colour, type, spacing and components as tokens your team can build on, so new pages stay consistent with the first ones." },
  { title: "Care after launch", a: "Care", b: "after launch", text: "Updates, new pages, speed and accessibility checks on a monthly plan, so the site keeps working as your business changes." },
];

export const process = [
  { title: "Brief", a: "It starts with", b: "a conversation.", text: "A call to understand your goals, your audience and your content. You get a written scope and a timeline." },
  { title: "Design", a: "A system", b: "before pages.", text: "Colour, type and components first, then the key pages, reviewed together in the browser rather than in static mockups." },
  { title: "Build", a: "Built to be", b: "fast.", text: "Clean, accessible code, tested on real phones and desktops as I go, not just at the end." },
  { title: "Launch", a: "Launched,", b: "then looked after.", text: "Go live, hand over, and keep improving with support if you want it." },
];
