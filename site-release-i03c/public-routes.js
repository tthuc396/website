import { restoredGuides } from "./restored-guides.js";

export const siteOrigin = "https://asinaglobal.com";

export const publicRoutes = [
  { path: "/", view: "home", title: "Florida Cabinetry & Countertops | Asina Global", description: "Explore Asina Global cabinetry, countertops and custom furniture for Florida projects. Compare kitchen, vanity and wardrobe options and start a project review.", index: true },
  { path: "/about/", view: "about", title: "About Asina Global | Florida Cabinetry & Countertops", description: "Meet Asina Global’s founders and see how the Florida team coordinates cabinetry, countertop review, production, quality checks, packing and shipping.", index: true },
  { path: "/cabinet-specifications/", view: "technical", title: "Cabinet Box Construction & Specifications | Asina Global", description: "Review cabinet construction, box materials, separate front options, hardware and installation notes. Confirm project specifications during review.", index: true },
  { path: "/door-profiles/", view: "profiles", title: "17 Cabinet Door Profiles | Asina Global", description: "Compare 17 cataloged door-profile references and save a direction for consultation. Confirm finish and configuration suitability during project review.", index: true },
  { path: "/materials-finishes/", view: "materials", title: "Cabinet Materials & Finishes | Asina Global", description: "Explore nine finish families and 172 indexed records, including 58 TFL references. The broader finish range includes 600+ colours. Request a project quote.", index: true },
  { path: "/cabinet-configurations/", view: "configurations", title: "Cabinet Configuration Quick Reference | Asina Global", description: "Use the Quick Book to identify cabinet names, codes and options across 362 references. Layouts follow project plans; confirm details during review.", index: true },
  { path: "/accessories/", view: "accessories", title: "Cabinet Storage Accessories & Hood Covers | Asina Global", description: "Review ten storage accessories and 12 custom hood styles shown in 13 visuals. Confirm cabinet fit, ventilation and specifications during project review.", index: true },
  { path: "/countertops/", view: "countertops", title: "Countertops & Full-Height Backsplashes | Asina Global", description: "Explore quartz, granite and laminate countertops, full-height backsplashes, material comparisons and eight edge-profile visuals. Request a project quote.", index: true },
  { path: "/vanity-wardrobe/", view: "vanity-wardrobe", title: "Vanity & Wardrobe Systems | Asina Global", description: "Explore custom vanity cabinet directions and cataloged wardrobe and closet storage systems. Review configurations and accessory references with Asina Global.", index: true },
  { path: "/complete-room/", view: "rooms", title: "Complete Room Applications | Asina Global", description: "Explore four cabinet transformations, popular kitchen pairings, hardware, hood covers, vanity and wardrobe applications in one complete-room reference.", index: true },
  { path: "/project-faqs/", view: "faqs", title: "Cabinetry & Project Supply FAQs | Asina Global", description: "Find concise answers about cabinet construction, profiles, finishes, Quick Book references, accessories, countertops and project review.", index: true },
  { path: "/project-guides/", view: "guides", title: "Cabinetry & Countertop Project Guides | Asina Global", description: "Browse cabinet and countertop project guides for builders, designers and procurement teams, including lead times, landed cost and supplier selection.", index: true },
  { path: "/project-review/", view: "consultation", title: "Florida Cabinetry Project Review | Asina Global", description: "Start a project review for cabinetry, countertops or custom furniture in Florida. Share room plans, finish references, project quantities and destination.", index: true },
  { path: "/multi-unit-cabinet-packages/", view: "guide", page: "multi-unit-supply", title: "Multi-Unit Cabinet Supply | Asina Global", description: "Plan Florida cabinet packages for multifamily developments, dealer programs and repeat projects. Review unit layouts, selections and receiving requirements.", index: true },
  { path: "/custom-furniture-packages/", view: "guide", page: "furniture-packages", title: "Custom Furniture Packages for Projects | Asina Global", description: "Plan custom furniture packages for restaurants, hospitality and repeat locations. Share quantities, room layouts and delivery needs for a project review.", index: true },
  { path: "/buyer-paths/", view: "guide", page: "commercial-supply", title: "Florida Cabinet & Countertop Supply | Asina Global", description: "Compare cabinetry, countertop and furniture sourcing for Florida commercial projects. Find guidance for mixed scopes, Orlando projects and supplier comparisons.", index: true },
  { path: "/project-supply-importer-resources/", view: "guide", page: "import-planning", title: "Cabinet Import Cost, Timing & Shipping | Asina Global", description: "Plan imported cabinet projects around landed cost, cabinet lead times, packing, shipping responsibilities and the details your team needs to request a quote.", index: true },
  { path: "/process/", view: "guide", page: "manufacturing-quality", title: "Cabinet Production, QA & Packing | Asina Global", description: "See how Asina Global and its manufacturing partner coordinate design review, sample approval, quality checks, packing and shipping for cabinet projects.", index: true },
  { path: "/privacy-policy/", view: "guide", page: "privacy", title: "Privacy Policy | Asina Global", description: "See how we use contact details and project information to respond to project reviews. Learn how to request correction or deletion of information you submit.", index: true },
  ...restoredGuides.map(({ path, id, title, description }) => ({ path, view: "guide", page: id, title, description, index: true })),
  { path: "/project-review/received/", view: "thank-you", title: "Project Review Received | Asina Global", description: "Your project review request has been received.", index: false }
];

// One-hop redirects into the new guided journey. Where the new information
// architecture combines an old article, the target opens the corresponding
// article section inside its concise topic hub.
export const publicRedirects = [
  ["/cabinets/", "/cabinet-specifications/"], ["/cabinets.html", "/cabinet-specifications/"], ["/cabinet-catalog.html", "/cabinet-specifications/"],
  ["/cabinet-malibu.html", "/404.html", 410], ["/cabinet-monterey.html", "/404.html", 410], ["/cabinet-newport.html", "/404.html", 410],
  ["/cabinet-catalina.html", "/404.html", 410], ["/cabinet-laguna.html", "/404.html", 410], ["/cabinet-jersey.html", "/404.html", 410],
  ["/cabinets/malibu/", "/404.html", 410], ["/cabinets/monterey/", "/404.html", 410], ["/cabinets/newport/", "/404.html", 410],
  ["/cabinets/catalina/", "/404.html", 410], ["/cabinets/laguna/", "/404.html", 410], ["/cabinets/jersey/", "/404.html", 410],
  ["/furniture/", "/custom-furniture-packages/"], ["/furniture-packages/", "/custom-furniture-packages/"], ["/furniture.html", "/custom-furniture-packages/"],
  ["/hospitality-furniture-packages/", "/custom-furniture-packages/#guide-topic-hospitality-ffe"],
  ["/hospitality-ffe-furniture-packages-florida/", "/custom-furniture-packages/#guide-topic-hospitality-ffe"],
  ["/qa-shipping-import-risk/", "/process/"], ["/qa/", "/process/#guide-topic-qa"],
  ["/qa-shipping/", "/process/#guide-topic-qa"], ["/import-risk/", "/process/#guide-topic-qa"],
  ["/design-to-production-support/", "/process/"], ["/designer/", "/process/"], ["/designer.html", "/process/"],
  ["/design-help/", "/process/"], ["/consult-design/", "/process/"],
  ["/contact/", "/project-review/#contact-details"], ["/contact.html", "/project-review/#contact-details"],
  ["/review/", "/project-review/"], ["/start-project-review/", "/project-review/"],
  ["/privacy/", "/privacy-policy/"], ["/about.html", "/about/"],
  ["/wholesale-cabinet-suppliers-central-florida/", "/orlando-commercial-project-supply/"],
  ["/importer-resources/", "/project-supply-importer-resources/"],
  ["/commercial-countertop-supply-orlando/", "/orlando-commercial-project-supply/"],
  ["/countertop-catalog.html", "/countertops/"], ["/countertops.html", "/countertops/"],
  ["/countertop-exotic.html", "/countertops/#countertop-surface-grid"], ["/countertop-natural.html", "/countertops/#countertop-surface-grid"],
  ["/countertop-grain.html", "/countertops/#countertop-surface-grid"], ["/quartz-guides.html", "/countertops/"],
  ["/guide-clean-quartz-countertops.html", "/countertops/"], ["/guide-modern-quartz-countertop-designs.html", "/countertops/"],
  ["/guide-quartz-slab-manufacturer.html", "/countertops/"], ["/countertops/quartz-slab-codes/", "/countertops/#countertop-surface-grid"],
  ["/countertops/exotic-quartz-slabs/", "/countertops/#countertop-surface-grid"], ["/countertops/natural-quartz-slabs/", "/countertops/#countertop-surface-grid"],
  ["/countertops/grain-quartz-slabs/", "/countertops/#countertop-surface-grid"],
  ["/blog/", "/project-guides/"], ["/blog/index.html", "/project-guides/"], ["/blog/how-to-clean-quartz-countertops.html", "/project-guides/"],
  ["/blog/modern-quartz-countertop-designs.html", "/project-guides/"], ["/blog/quartz-slab-manufacturer.html", "/project-guides/"],
  ["/index.html", "/"], ["/landing.html", "/"], ["/faq.html", "/project-faqs/"], ["/projects.html", "/complete-room/"],
  ["/restaurant-project-supply/", "/custom-furniture-packages/"]
].map(([from, to, status = 301]) => ({ from, to, status }));

export const hostRedirects = [
  { from: "http://www.asinaglobal.com/*", to: "https://asinaglobal.com/:splat" },
  { from: "https://www.asinaglobal.com/*", to: "https://asinaglobal.com/:splat" },
  { from: "http://asinaglobal.com/*", to: "https://asinaglobal.com/:splat" }
];

export const routeForPath = (pathname) => publicRoutes.find((route) => route.path === (pathname.endsWith("/") ? pathname : `${pathname}/`));

export function publicPathForView(view, page = "", topic = "", hash = "") {
  let route;
  if (view === "guide" && page === "project-review") route = publicRoutes.find((item) => item.view === "consultation");
  else if (view === "guide") route = publicRoutes.find((item) => item.view === "guide" && item.page === page);
  else if (view === "quickbook") route = publicRoutes.find((item) => item.path === "/cabinet-configurations/");
  else if (view === "accessories-catalogue") route = publicRoutes.find((item) => item.path === "/accessories/");
  else if (view === "lookbook") route = publicRoutes.find((item) => item.path === "/complete-room/");
  else route = publicRoutes.find((item) => item.view === view);
  if (!route) route = publicRoutes[0];

  const extraHash = view === "quickbook" ? "quick-book-reader" : view === "accessories-catalogue" ? "accessories-catalogue" : topic ? `guide-${topic}` : hash;
  return `${route.path}${extraHash ? `#${extraHash.replace(/^#/, "")}` : ""}`;
}
