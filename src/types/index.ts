export type Flavour = {
  id: string;
  name: string;
  tagline: string;
  price: number;
  image: string;
  /** accent colour sampled from the can art, used for glows */
  color: string;
  label?: string;
  featured?: boolean;
};

export type NavLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: "facebook" | "instagram" | "x" | "linkedin";
};

export type FuelFact = {
  value: number;
  unit: string;
  label: string;
  note: string;
};

export type GalleryItem =
  | {
      kind: "photo";
      title: string;
      caption: string;
      /** focal point of the crop, also used as the zoom origin */
      focus: string;
      zoom?: number;
    }
  | { kind: "flavour"; flavourId: string }
  | { kind: "quote"; title: string; caption: string };
