/*
 * Sample homepage and navigation content. Placeholder only: replace with CMS
 * or database content later. Products live in the database (./products.ts);
 * the rails below only list which ones to feature, by slug.
 *
 * Keep this module free of database imports: the site header and footer
 * read their links from here.
 */

import { img, type SampleImage } from "./images";

export type { SampleImage };
export { formatPrice } from "./stock";

export type Collection = {
  id: string;
  name: string;
  description: string;
  href: string;
  image: SampleImage;
};

// ---------------------------------------------------------------------------

export const hero = {
  eyebrow: "Autumn / Winter",
  title: "The Quiet Season",
  description:
    "Soft tailoring, heavy knits and considered layers, cut for the colder months.",
  primary: { label: "Shop the collection", href: "/collections/autumn-winter" },
  secondary: { label: "Discover the campaign", href: "/stories/the-quiet-season" },
  image: img(
    "1552374196-1ab2a1c593e8",
    "Model seated on a wooden stool in a camel overcoat and cream trousers",
    "50% 8%",
  ),
};

export const categories: Collection[] = [
  {
    id: "women",
    name: "Women",
    description: "Ready-to-wear",
    href: "/women",
    image: img(
      "1485968579580-b6d095142e6e",
      "Woman in a tartan coat walking down a city street",
      "50% 25%",
    ),
  },
  {
    id: "men",
    name: "Men",
    description: "Tailoring and casualwear",
    href: "/men",
    image: img(
      "1617137968427-85924c800a22",
      "Man in a navy suit standing outside a glass building",
      "50% 30%",
    ),
  },
  {
    id: "bags",
    name: "Bags",
    description: "Top handles and totes",
    href: "/bags",
    image: img(
      "1594223274512-ad4803739b7c",
      "Teal grained-leather top-handle bag beside a pair of glasses",
    ),
  },
  {
    id: "jewelry",
    name: "Jewelry",
    description: "Fine and fashion",
    href: "/jewelry",
    image: img(
      "1535632066927-ab7c9ab60908",
      "Crystal and sapphire drop earrings resting on a monstera leaf",
    ),
  },
];

export const newArrivalSlugs = [
  "woven-leather-tote",
  "cotton-crewneck-sweatshirt",
  "grained-leather-satchel",
  "draped-crepe-dress",
  "grained-leather-ankle-boot",
  "suede-bomber-jacket",
  "floral-print-pump",
  "fringed-knit-poncho",
];

export const editorials: Collection[] = [
  {
    id: "evening",
    name: "After Dark",
    description: "Eveningwear in saturated color and fluid silhouettes.",
    href: "/collections/evening",
    image: img(
      "1595777457583-95e059d581b8",
      "Woman in a flowing red gown on stone steps",
      "50% 30%",
    ),
  },
  {
    id: "tailoring",
    name: "The Tailoring Edit",
    description: "Structured suiting, refined in wool and texture.",
    href: "/collections/tailoring",
    image: img(
      "1594938298603-c8148c4dae35",
      "Close view of a blue checked three-piece wool suit",
      "50% 40%",
    ),
  },
];

export const feature = {
  eyebrow: "Fine Jewelry",
  title: "Made to Be Kept",
  description:
    "Pearls, gold and stones set by hand, designed to be worn every day and handed down.",
  cta: { label: "Explore jewelry", href: "/jewelry" },
  image: img(
    "1599643478518-a784e5dc4c8f",
    "Layered gold chains with a crescent pendant and a faceted blue stone",
  ),
};

export const accessorySlugs = [
  "freshwater-pearl-bracelet",
  "sculpted-gold-hoops",
  "round-metal-sunglasses",
  "minimal-leather-watch",
  "suede-brogue",
];

export const services = [
  {
    title: "Complimentary Shipping",
    description: "Free express delivery and returns on every order.",
  },
  {
    title: "Signature Packaging",
    description: "Every piece arrives wrapped and ready to give.",
  },
  {
    title: "Book an Appointment",
    description: "Shop in store or by video with a client advisor.",
  },
  {
    title: "Care & Repairs",
    description: "Lifetime care for leather goods and fine jewelry.",
  },
];

export const navigation = [
  { label: "New In", href: "/new" },
  { label: "Women", href: "/women" },
  { label: "Men", href: "/men" },
  { label: "Bags", href: "/bags" },
  { label: "Jewelry", href: "/jewelry" },
  { label: "Gifts", href: "/gifts" },
];

export const footerLinks = [
  {
    title: "Client Services",
    links: [
      { label: "Contact us", href: "/contact" },
      { label: "Shipping", href: "/shipping" },
      { label: "Returns", href: "/returns" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "The House",
    links: [
      { label: "About", href: "/about" },
      { label: "Stories", href: "/stories" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  },
];
