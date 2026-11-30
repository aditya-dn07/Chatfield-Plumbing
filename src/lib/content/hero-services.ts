
export const heroServices = ([
  { label: "Plumbing and drainage", href: "/services/#plumbing", slug: "services", icon: "water" },
  { label: "Hot water systems", href: "/services/#hot-water", slug: "hot-water", icon: "hot-water" },
  { label: "Gasfitting", href: "/gasfitting/", slug: "gas-cooking-appliances", icon: "flame" },
  { label: "Property maintenance", href: "/plumbing-maintenance/", slug: "plumbing-maintenance", icon: "tools" },
] as const).map((service) => ({ ...service, image: { src: `/images/pages/${service.slug}.webp`, alt: `Illustrative ${service.label.toLowerCase()} concept` } }));
