/*
 * Sample catalog used by `npm run db:seed`. This is the product data the
 * storefront shipped with before it moved to Postgres. Prices are whole USD
 * here and are converted to cents by the seed script.
 */

import { img, type SampleImage } from "../lib/images";
import { ONE_SIZE } from "../lib/stock";

export type SeedProduct = {
  slug: string;
  name: string;
  /** Category display name; categories are derived from these. */
  category: string;
  price: number;
  compareAt?: number;
  badge?: "New" | "Limited";
  color: string;
  colors?: number;
  description: string;
  details: string[];
  composition: string;
  care: string;
  /** Stock per size, in display order. */
  sizes: { label: string; stock: number }[];
  image: SampleImage;
  closeUp: { alt: string; focus: string; zoom: number };
};

const oneSize = (stock: number) => [{ label: ONE_SIZE, stock }];

const product = (data: SeedProduct) => data;

export const seedProducts: SeedProduct[] = [
  product({
    slug: "woven-leather-tote",
    name: "Woven Leather Tote",
    category: "Bags",
    price: 2890,
    badge: "New",
    color: "Cognac",
    description:
      "A soft, roomy tote hand-woven from wide strips of vegetable-tanned leather, finished with a slim gold-tone chain.",
    details: [
      "Open top with magnetic closure",
      "Interior zip pocket",
      "Detachable chain shoulder strap",
      "W 42 × H 30 × D 14 cm",
    ],
    composition: "100% calf leather. Brass hardware with gold-tone finish.",
    care: "Store in the dust bag provided. Keep away from direct heat and moisture.",
    sizes: oneSize(8),
    image: img(
      "1598532163257-ae3c6b2524b6",
      "Cognac woven leather tote with a gold chain strap",
    ),
    closeUp: {
      alt: "Close-up of the woven leather and gold chain",
      focus: "45% 55%",
      zoom: 1.8,
    },
  }),
  product({
    slug: "cotton-crewneck-sweatshirt",
    name: "Cotton Crewneck Sweatshirt",
    category: "Ready-to-wear",
    price: 690,
    badge: "New",
    color: "Marigold",
    colors: 3,
    description:
      "A relaxed crewneck in brushed loopback cotton, cut with dropped shoulders and ribbed trims.",
    details: [
      "Relaxed fit; take your usual size",
      "Ribbed collar, cuffs and hem",
      "Model is 177 cm and wears size S",
    ],
    composition: "100% organic cotton.",
    care: "Machine wash cold, inside out. Dry flat.",
    sizes: [
      { label: "XS", stock: 0 },
      { label: "S", stock: 4 },
      { label: "M", stock: 2 },
      { label: "L", stock: 6 },
      { label: "XL", stock: 1 },
    ],
    image: img(
      "1578587018452-892bacefd3f2",
      "Model in an orange cotton crewneck sweatshirt and jeans",
      "50% 20%",
    ),
    closeUp: {
      alt: "Close-up of the sweatshirt's brushed cotton and ribbed cuff",
      focus: "50% 60%",
      zoom: 1.7,
    },
  }),
  product({
    slug: "grained-leather-satchel",
    name: "Grained Leather Satchel",
    category: "Bags",
    price: 2150,
    color: "Dove Grey",
    description:
      "A structured satchel in pebble-grain leather with twin buckled straps and a top handle.",
    details: [
      "Buckle-strap front with hidden magnetic closures",
      "Two interior compartments",
      "Adjustable, detachable shoulder strap",
      "W 26 × H 20 × D 9 cm",
    ],
    composition: "100% calf leather. Brass hardware with gold-tone finish.",
    care: "Wipe with a soft dry cloth. Store stuffed in the dust bag provided.",
    sizes: oneSize(2),
    image: img(
      "1605733513597-a8f8341084e6",
      "Dove grey grained-leather satchel with buckled straps",
    ),
    closeUp: {
      alt: "Close-up of the satchel's buckle straps and grained leather",
      focus: "50% 65%",
      zoom: 1.8,
    },
  }),
  product({
    slug: "draped-crepe-dress",
    name: "Draped Crepe Dress",
    category: "Dresses",
    price: 2200,
    color: "Scarlet",
    colors: 2,
    description:
      "A fitted mini dress in fluid crepe, with a long draped sash that falls from the hip to the floor.",
    details: [
      "Slim fit through the body",
      "High neck with concealed back zip",
      "Model is 178 cm and wears IT 40",
    ],
    composition: "Main: 100% viscose. Lining: 100% silk.",
    care: "Dry clean only.",
    sizes: [
      { label: "IT 38", stock: 3 },
      { label: "IT 40", stock: 5 },
      { label: "IT 42", stock: 0 },
      { label: "IT 44", stock: 2 },
    ],
    image: img(
      "1612336307429-8a898d10e223",
      "Model in a red draped crepe dress with a long sash",
      "50% 20%",
    ),
    closeUp: {
      alt: "Close-up of the dress's draped crepe sash",
      focus: "48% 50%",
      zoom: 2,
    },
  }),
  product({
    slug: "grained-leather-ankle-boot",
    name: "Grained Leather Ankle Boot",
    category: "Shoes",
    price: 1290,
    color: "Espresso",
    description:
      "A lace-up ankle boot in burnished grain leather on a stacked leather heel and rubber-injected sole.",
    details: [
      "Goodyear-welted construction",
      "Leather lining and insole",
      "Heel height 3 cm",
    ],
    composition: "Upper: 100% calf leather. Sole: leather and rubber.",
    care: "Polish with neutral cream. Use cedar shoe trees between wears.",
    sizes: [
      { label: "39", stock: 2 },
      { label: "40", stock: 5 },
      { label: "41", stock: 6 },
      { label: "42", stock: 4 },
      { label: "43", stock: 0 },
      { label: "44", stock: 1 },
    ],
    image: img(
      "1608256246200-53e635b5b65f",
      "Pair of dark brown lace-up leather ankle boots",
    ),
    closeUp: {
      alt: "Close-up of the boot's burnished leather and laces",
      focus: "55% 55%",
      zoom: 1.8,
    },
  }),
  product({
    slug: "suede-bomber-jacket",
    name: "Suede Bomber Jacket",
    category: "Outerwear",
    price: 3150,
    compareAt: 3700,
    color: "Terracotta",
    description:
      "A lightweight bomber in brushed goat suede with a two-way zip, welt pockets and ribbed trims.",
    details: [
      "Regular fit",
      "Two-way front zip",
      "Utility sleeve pocket",
      "Fully lined",
    ],
    composition: "Shell: 100% goat suede. Lining: 100% cupro.",
    care: "Specialist leather clean only.",
    sizes: [
      { label: "46", stock: 0 },
      { label: "48", stock: 0 },
      { label: "50", stock: 0 },
      { label: "52", stock: 0 },
      { label: "54", stock: 0 },
    ],
    image: img(
      "1591047139829-d91aecb6caea",
      "Terracotta bomber jacket held up on a hanger",
    ),
    closeUp: {
      alt: "Close-up of the bomber's zip and ribbed collar",
      focus: "45% 40%",
      zoom: 1.8,
    },
  }),
  product({
    slug: "floral-print-pump",
    name: "Floral Print Pump",
    category: "Shoes",
    price: 950,
    color: "Azure Floral",
    description:
      "A pointed-toe pump in printed satin on a slender 10 cm heel, lined in soft leather.",
    details: ["Pointed toe", "Heel height 10 cm", "Leather lining and sole"],
    composition: "Upper: 100% silk satin. Lining and sole: calf leather.",
    care: "Wipe gently with a dry cloth. Store in the dust bag provided.",
    sizes: [
      { label: "36", stock: 3 },
      { label: "37", stock: 0 },
      { label: "38", stock: 4 },
      { label: "39", stock: 2 },
      { label: "40", stock: 5 },
    ],
    image: img(
      "1543163521-1bf539c55dd2",
      "Pair of blue floral-print stiletto pumps on a pale plinth",
    ),
    closeUp: {
      alt: "Close-up of the pump's floral satin print",
      focus: "40% 70%",
      zoom: 1.8,
    },
  }),
  product({
    slug: "fringed-knit-poncho",
    name: "Fringed Knit Poncho",
    category: "Knitwear",
    price: 1180,
    color: "Ivory",
    colors: 2,
    description:
      "An open-stitch poncho knitted from a cotton and linen blend, with a deep hand-knotted fringe.",
    details: ["V-neck", "Hand-knotted fringe", "Length 72 cm at center back"],
    composition: "70% cotton, 30% linen.",
    care: "Hand wash cold. Dry flat in shape.",
    sizes: oneSize(12),
    image: img(
      "1434389677669-e08b4cac3105",
      "Ivory open-knit poncho with a fringed hem on a wooden hanger",
    ),
    closeUp: {
      alt: "Close-up of the poncho's open knit stitch",
      focus: "50% 50%",
      zoom: 2,
    },
  }),
  product({
    slug: "freshwater-pearl-bracelet",
    name: "Freshwater Pearl Bracelet",
    category: "Jewelry",
    price: 690,
    color: "White Pearl",
    description:
      "A single strand of hand-knotted freshwater pearls, closed with a pavé crystal clasp.",
    details: ["Pearls 6–7 mm", "Hand-knotted on silk", "Length 18 cm"],
    composition: "Freshwater pearls, sterling silver, crystal.",
    care: "Wipe with a soft cloth after wearing. Avoid perfume and water.",
    sizes: oneSize(6),
    image: img(
      "1515562141207-7a88fb7ce338",
      "Freshwater pearl bracelet with a crystal clasp",
    ),
    closeUp: {
      alt: "Close-up of the bracelet's pearls and crystal clasp",
      focus: "40% 55%",
      zoom: 1.8,
    },
  }),
  product({
    slug: "sculpted-gold-hoops",
    name: "Sculpted Gold Hoops",
    category: "Jewelry",
    price: 520,
    badge: "New",
    color: "Gold",
    description:
      "Small, weighty hoops with a hand-sculpted twisted profile, cast in gold vermeil.",
    details: ["Diameter 2 cm", "Hinged closure", "Sold as a pair"],
    composition: "18k gold vermeil on sterling silver.",
    care: "Polish with the cloth provided. Store separately.",
    sizes: oneSize(1),
    image: img(
      "1617038220319-276d3cfab638",
      "Sculpted gold hoop earrings beside a seashell",
    ),
    closeUp: {
      alt: "Close-up of the hoops' twisted gold profile",
      focus: "55% 55%",
      zoom: 1.8,
    },
  }),
  product({
    slug: "round-metal-sunglasses",
    name: "Round Metal Sunglasses",
    category: "Eyewear",
    price: 450,
    color: "Gold / Green",
    description:
      "Fine round frames in brushed metal with tinted mineral lenses and adjustable nose pads.",
    details: ["Lens width 50 mm", "100% UV protection", "Case and cloth included"],
    composition: "Frame: titanium. Lenses: mineral glass.",
    care: "Clean with the cloth provided. Store in the case.",
    sizes: oneSize(9),
    image: img(
      "1511499767150-a48a237f0083",
      "Round gold-frame sunglasses with green lenses",
    ),
    closeUp: {
      alt: "Close-up of the sunglasses' fine metal frame",
      focus: "45% 45%",
      zoom: 1.8,
    },
  }),
  product({
    slug: "minimal-leather-watch",
    name: "Minimal Leather Watch",
    category: "Watches",
    price: 1150,
    color: "Taupe",
    description:
      "A slim, quiet watch with a white lacquered dial, rose-gold hands and a suede-lined leather strap.",
    details: [
      "Case diameter 36 mm",
      "Swiss quartz movement",
      "Water resistant to 30 m",
    ],
    composition: "Case: stainless steel, rose-gold PVD. Strap: calf leather.",
    care: "Avoid water on the leather strap. Service every 3–4 years.",
    sizes: oneSize(4),
    image: img(
      "1524592094714-0f0654e20314",
      "Minimal white-dial watch with a taupe leather strap",
    ),
    closeUp: {
      alt: "Close-up of the watch's white dial and rose-gold hands",
      focus: "40% 40%",
      zoom: 1.6,
    },
  }),
  product({
    slug: "suede-brogue",
    name: "Suede Brogue",
    category: "Shoes",
    price: 780,
    color: "Teal",
    description:
      "A laceless brogue in soft suede with traditional wingtip punching and a leather sole.",
    details: ["Slip-on construction", "Leather lining and sole", "Heel height 2 cm"],
    composition: "Upper: 100% calf suede. Sole: leather.",
    care: "Brush with a suede brush. Treat with a protector spray before wearing.",
    sizes: [
      { label: "40", stock: 3 },
      { label: "41", stock: 7 },
      { label: "42", stock: 5 },
      { label: "43", stock: 2 },
      { label: "44", stock: 0 },
    ],
    image: img(
      "1560343090-f0409e92791a",
      "Teal suede brogue on a pale pink plinth",
    ),
    closeUp: {
      alt: "Close-up of the brogue's wingtip punching",
      focus: "55% 55%",
      zoom: 1.8,
    },
  }),
];
