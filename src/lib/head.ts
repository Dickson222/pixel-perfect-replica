const SITE_ORIGIN = "https://www.blossomglobalmultilinks.com";
const DEFAULT_OG_IMAGE = "/images/blossom-cleaning-social.jpg";

const PAGE_OG_IMAGES: Record<string, string> = {
  "/about": "/images/team-group-photo.jpeg",
  "/blog": "/images/cleaner-equipment.jpeg",
  "/clients": "/images/team-group.jpeg",
  "/cleaning-supplies": "/images/images/Cleaning Equipment Supply.png",
  "/company-policies": "/images/team-training.jpeg",
  "/contact": "/images/cleaning-agents.jpg",
  "/corporate-cleaning": "/images/images/Commercial & Corporate Cleaning.png",
  "/event-cleaning": "/images/images/Event & Exhibition Cleaning.png",
  "/faq": "/images/cleaner-equipment.jpeg",
  "/hygiene-education": "/images/images/Facility Support Services.png",
  "/industrial-facility-support": "/images/images/Industrial Cleaning.png",
  "/janitorial-staffing": "/images/janitorial-staffing.jpeg",
  "/projects": "/images/cleaner-vacuuming.jpeg",
  "/request-a-quote": "/images/cleaner-mopping.jpeg",
  "/residential-cleaning": "/images/images/Residential Cleaning.png",
  "/services": "/images/cleaner-equipment.jpeg",
  "/team": "/images/team-group.jpeg",
  "/testimonials": "/images/team-group.jpeg",
  "/post-construction-cleaning": "/images/post-construction-cleaning.jpeg",
};

export function canonicalUrl(path: string) {
  const pathname = path.split(/[?#]/, 1)[0].replace(/^\/+/, "");
  return new URL(`/${pathname}`, `${SITE_ORIGIN}/`).toString();
}

export function pageHead(opts: {
  title: string;
  description: string;
  path: string;
  ogType?: string;
  ogDescription?: string;
  image?: string;
}) {
  const canonical = canonicalUrl(opts.path);
  const image = new URL(
    opts.image || PAGE_OG_IMAGES[opts.path] || DEFAULT_OG_IMAGE,
    `${SITE_ORIGIN}/`,
  ).toString();
  const ogDescription = opts.ogDescription ?? opts.description;

  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      { property: "og:title", content: opts.title },
      { property: "og:description", content: ogDescription },
      { property: "og:type", content: opts.ogType ?? "website" },
      { property: "og:url", content: canonical },
      { property: "og:image", content: image },
      { name: "twitter:title", content: opts.title },
      { name: "twitter:description", content: ogDescription },
      { name: "twitter:image", content: image },
    ],
  };
}
