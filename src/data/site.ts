import type { FuelFact, GalleryItem, NavLink, SocialLink } from "@/types";

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Shop", href: "#lineup" },
  { label: "About", href: "#story" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "Facebook", href: "#", icon: "facebook" },
  { label: "Instagram", href: "#", icon: "instagram" },
  { label: "X", href: "#", icon: "x" },
  { label: "LinkedIn", href: "#", icon: "linkedin" },
];

export const heroCopy =
  "Charged with caffeine, taurine and B-vitamins. Made for the moments you can't slow down.";

export const storyLines = ["Since", "2002", "Prod", "ucing"];

// fake data: replace with the real nutrition panel
export const fuelFacts: FuelFact[] = [
  { value: 160, unit: "mg", label: "Caffeine", note: "Fast lift, steady focus" },
  { value: 1000, unit: "mg", label: "Taurine", note: "Built for long sessions" },
  { value: 100, unit: "%", label: "B-Vitamins", note: "Daily B6 & B12 per can" },
  { value: 0, unit: "g", label: "Sugar", note: "Zero crash, full charge" },
];

export const marqueeWords = [
  "Full charge",
  "No limits",
  "Zero crash",
  "Five flavours",
  "Stay wired",
];

export const galleryItems: GalleryItem[] = [
  {
    kind: "photo",
    title: "Train hard",
    caption: "The pre-session ritual",
    focus: "50% 50%",
  },
  { kind: "flavour", flavourId: "nitro-orange" },
  {
    kind: "photo",
    title: "Own the ball",
    caption: "Ninety minutes, full control",
    focus: "28% 82%",
    zoom: 1.7,
  },
  { kind: "flavour", flavourId: "nitro-red" },
  {
    kind: "quote",
    title: "#Nitro moments",
    caption: "Tag us on Instagram to get featured here.",
  },
  { kind: "flavour", flavourId: "nitro-green" },
  {
    kind: "photo",
    title: "Ignite",
    caption: "When the second half starts",
    focus: "88% 48%",
    zoom: 1.8,
  },
  { kind: "flavour", flavourId: "nitro-sky" },
  { kind: "flavour", flavourId: "nitro-blue" },
];

export const ctaCopy =
  "Get first drops, athlete collabs and 10% off your first order. No spam, just charge.";

export const legalCopy =
  "High caffeine content. Not recommended for children or pregnant or breastfeeding women.";

export const copyrightYear = 2026;
