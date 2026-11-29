import type { Flavour } from "@/types";

// fake data
export const flavours: Flavour[] = [
  {
    id: "nitro-orange",
    name: "Nitro Orange",
    tagline: "High Intensity",
    price: 10.58,
    image: "/images/cans/can-orange.png",
    color: "#ff8a1f",
  },
  {
    id: "nitro-red",
    name: "Nitro Red",
    tagline: "High Intensity",
    price: 11.0,
    image: "/images/cans/can-red.png",
    color: "#ff3340",
  },
  {
    id: "nitro-green",
    name: "Nitro Green",
    tagline: "High Intensity",
    price: 12.0,
    image: "/images/cans/can-green.png",
    color: "#9be22d",
    label: "/images/cans/label-green.jpg",
    featured: true,
  },
  {
    id: "nitro-sky",
    name: "Nitro Sky",
    tagline: "Zero Sugar",
    price: 11.0,
    image: "/images/cans/can-sky.png",
    color: "#6fe3ff",
  },
  {
    id: "nitro-blue",
    name: "Nitro Blue",
    tagline: "Night Edition",
    price: 10.58,
    image: "/images/cans/can-blue.png",
    color: "#3d6bff",
  },
];
