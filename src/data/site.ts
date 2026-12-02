export const studio = {
  name: "Form & Living",
  shortName: "Form & Living",
  location: "Ahmedabad, India",
  founded: "2014",
  phoneDisplay: "+91 85112 74216",
  phoneTel: "+918511274216",
  email: "hello@formandliving.example",
  whatsappUrl: `https://wa.me/918511274216?text=${encodeURIComponent(
    "Hello Form & Living, I would like to talk about an interior design project.",
  )}`,
  addressNote: "Ahmedabad studio — address placeholder",
  mapUrl: "https://maps.google.com/?q=Ahmedabad",
  mapLabel: "Google Maps (placeholder — replace with the studio pin)",
} as const;

export const navigation = [
  { label: "Projects", href: "/project" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Testimonials", href: "/testimonial" },
] as const;

export const socialLinks = [
  {
    platform: "instagram",
    label: "Instagram (placeholder)",
    href: "https://www.instagram.com/",
  },
  {
    platform: "facebook",
    label: "Facebook (placeholder)",
    href: "https://www.facebook.com/",
  },
  {
    platform: "linkedin",
    label: "LinkedIn (placeholder)",
    href: "https://www.linkedin.com/",
  },
] as const;

export type NavHref = (typeof navigation)[number]["href"] | "/";
