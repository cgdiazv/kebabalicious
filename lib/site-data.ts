export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  description: string;
  price: number;
  image: string;
  tag?: "Favorito" | "Nuevo" | "Vegetariano" | "Picante";
}

export type MenuCategoryId =
  | "kebabaclassics"
  | "kebabafusions"
  | "burgerlicious"
  | "kebabagreens"
  | "kiddielicious"
  | "complementos";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  subtitle: string;
}

export const SITE_INFO = {
  brandName: "Kebabalicious",
  tagline: "Kebabs inspirados con un toque americano",
  city: "San Pedro Sula, Honduras",
  addressLine1: "Avenida Circunvalación, Plaza Morpho #15",
  addressLine2: "6 Calle A N.O., 21101 San Pedro Sula, Cortés, Honduras",
  phoneDisplay: "+504 2516-2579",
  phoneHref: "tel:+50425162579",
  whatsappDisplay: "+504 9507-1206",
  whatsappUrl: "https://api.whatsapp.com/send?phone=50495071206",
  email: "info@eatkebabalicious.com",
  hoursSummary: "Lunes a Domingo · 11:00 AM – 9:00 PM",
  schedule: [
    { day: "Lunes", hours: "11:00 AM – 9:00 PM" },
    { day: "Martes", hours: "11:00 AM – 9:00 PM" },
    { day: "Miércoles", hours: "11:00 AM – 9:00 PM" },
    { day: "Jueves", hours: "11:00 AM – 9:00 PM" },
    { day: "Viernes", hours: "11:00 AM – 10:00 PM" },
    { day: "Sábado", hours: "11:00 AM – 10:00 PM" },
    { day: "Domingo", hours: "11:00 AM – 9:00 PM" },
  ],
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Kebabalicious+Plaza+Morpho+San+Pedro+Sula+Honduras",
  wazeUrl:
    "https://waze.com/ul?q=Kebabalicious%20Plaza%20Morpho%20San%20Pedro%20Sula",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Kebabalicious%20Plaza%20Morpho%20San%20Pedro%20Sula%20Honduras&t=&z=16&ie=UTF8&iwloc=&output=embed",
  facebookUrl: "https://www.facebook.com/kebabalicious",
  instagramUrl: "https://www.instagram.com/kebabalicious.hn",
  deliveryEnabled: false,
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/menu", label: "Menú" },
  { href: "/ubicacion", label: "Ubicación" },
  { href: "/contacto", label: "Contacto" },
] as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "kebabaclassics",
    label: "Kebabaclassics",
    subtitle: "Nuestras recetas tradicionales en pan pita calientito con ingredientes frescos.",
  },
  {
    id: "kebabafusions",
    label: "Kebabafusions",
    subtitle: "Creaciones de autor que combinan lo mejor del kebab con sabores atrevidos.",
  },
  {
    id: "burgerlicious",
    label: "Burgerlicious",
    subtitle: "Hamburguesas jugosas y sándwiches de pollo crujiente en pan brioche.",
  },
  {
    id: "kebabagreens",
    label: "Kebabagreens",
    subtitle: "Ensaladas frescas, abundantes y llenas de sabor mediterráneo.",
  },
  {
    id: "kiddielicious",
    label: "Kiddielicious",
    subtitle: "Especial para los más pequeños de la casa.",
  },
  {
    id: "complementos",
    label: "Complementos",
    subtitle: "Acompañamientos crujientes, entradas árabes y sopas recién hechas.",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Kebabaclassics
  {
    id: "chicken-shawarma",
    name: "Chicken Shawarma",
    category: "kebabaclassics",
    description:
      "Pollo marinado en especias tradicionales, vegetales frescos y nuestra salsa cremosa de la casa en pan pita.",
    price: 235,
    image: "/images/chicken-shawarma.jpg",
    tag: "Favorito",
  },
  {
    id: "chicken-gyro",
    name: "Chicken Gyro",
    category: "kebabaclassics",
    description:
      "Tiras jugosas de pollo asado con lechuga, tomate, cebolla roja y tzatziki refrescante.",
    price: 239,
    image: "/images/chicken-gyro.jpg",
  },
  {
    id: "lamb-doner",
    name: "Lamb Döner",
    category: "kebabaclassics",
    description:
      "Cordero sazonado al estilo döner servido con vegetales crujientes y aderezo tradicional.",
    price: 259,
    image: "/images/lamb-doner.jpg",
    tag: "Favorito",
  },
  {
    id: "gyro-kebab",
    name: "Gyro Kebab",
    category: "kebabaclassics",
    description:
      "Clásico gyro con carne sazonada, pepino, tomate, cebolla morada y salsa de yogur con hierbas.",
    price: 249,
    image: "/images/gyro-kebab.jpg",
  },
  {
    id: "habibi-kebab",
    name: "Habibi Kebab",
    category: "kebabaclassics",
    description:
      "Combinación de cordero y falafel crujiente con hummus cremoso y vegetales frescos.",
    price: 219,
    image: "/images/habibi-kebab.jpg",
  },
  {
    id: "felafel-kebab",
    name: "Felafel Kebab",
    category: "kebabaclassics",
    description:
      "Croquetas doradas de garbanzo con especias, hummus, ensalada fresca y aderezo de la casa.",
    price: 219,
    image: "/images/felafel-kebab.jpg",
    tag: "Vegetariano",
  },
  {
    id: "mini-chicken-doner",
    name: "Mini Chicken Döner",
    category: "kebabaclassics",
    description:
      "Versión más ligera de nuestro döner de pollo, ideal para un antojo rápido o menú infantil.",
    price: 169,
    image: "/images/mini-chicken-doner.jpg",
  },
  {
    id: "mini-lamb-doner",
    name: "Mini Lamb Döner",
    category: "kebabaclassics",
    description:
      "Todo el sabor de nuestro döner de cordero en un tamaño práctico y delicioso.",
    price: 179,
    image: "/images/mini-lamb-doner.jpg",
  },

  // Kebabafusions
  {
    id: "extreme-kebab",
    name: "Extreme Kebab",
    category: "kebabafusions",
    description:
      "Cordero, chicken shawarma, falafel, papas fritas adentro e ingredientes clásicos en un solo kebab.",
    price: 295,
    image: "/images/extreme-kebab.jpg",
    tag: "Favorito",
  },
  {
    id: "philly-steak-kebab",
    name: "Philly Steak Kebab",
    category: "kebabafusions",
    description:
      "Cordero, queso mozzarella derretido, cebolla y chile dulce salteados con tocino crujiente.",
    price: 302,
    image: "/images/philly-steak-kebab.jpg",
    tag: "Favorito",
  },
  {
    id: "red-sea-kebab",
    name: "Red Sea Kebab",
    category: "kebabafusions",
    description:
      "Camarones asados, lechuga, tomate, maíz dulce, repollo morado y aderezo chipotle.",
    price: 302,
    image: "/images/red-sea-kebab.jpg",
  },
  {
    id: "texas-kebab",
    name: "Texas Kebab",
    category: "kebabafusions",
    description:
      "Cordero salteado con cebolla caramelizada, salsa BBQ ahumada y pepinillos crujientes.",
    price: 279,
    image: "/images/texas-kebab.jpg",
  },
  {
    id: "sancho-kebab",
    name: "Sancho Kebab",
    category: "kebabafusions",
    description:
      "Estilo Tex-Mex con chicken shawarma, aguacate fresco, maíz, tortilla chips crujientes y salsa cremosa.",
    price: 269,
    image: "/images/sancho-kebab.jpg",
  },
  {
    id: "chiludo-kebab",
    name: "Chiludo Kebab",
    category: "kebabafusions",
    description:
      "Chicken shawarma con mezcla de chiles, jalapeños y banana peppers para amantes del picante.",
    price: 274,
    image: "/images/chiludo-kebab.jpg",
    tag: "Picante",
  },
  {
    id: "julius-caesar-kebab",
    name: "Julius Caesar Kebab",
    category: "kebabafusions",
    description:
      "Pollo asado, lechuga romana, queso parmesano, crutones y aderezo César envueltos en pan pita.",
    price: 259,
    image: "/images/julius-caesar-kebab.jpg",
  },
  {
    id: "fried-chicken-kebab",
    name: "Fried Chicken Kebab",
    category: "kebabafusions",
    description:
      "Tiras de pollo crujiente, vegetales frescos y salsa especial dentro de nuestro pan pita calientito.",
    price: 259,
    image: "/images/fried-chicken-kebab.jpg",
  },

  // Burgerlicious
  {
    id: "hot-honey-chicken",
    name: "Hot Honey Chicken",
    category: "burgerlicious",
    description:
      "Pechuga de pollo empanizada en cinco especias con glaseado hot honey, pan brioche y aderezo de la casa.",
    price: 239,
    image: "/images/13-kebabalicious.jpg",
    tag: "Nuevo",
  },
  {
    id: "philly-burger",
    name: "Philly Burger",
    category: "burgerlicious",
    description:
      "Carne jugosa a la plancha con queso derretido, cebolla salteada, chile dulce y tocino crujiente.",
    price: 269,
    image: "/images/philly-burger.jpg",
    tag: "Favorito",
  },
  {
    id: "texas-burger",
    name: "Texas Burger",
    category: "burgerlicious",
    description:
      "Hamburguesa con salsa BBQ, tocino ahumado, queso cheddar, lechuga y tomate fresco.",
    price: 265,
    image: "/images/texas-burger.jpg",
  },
  {
    id: "cheeseburger",
    name: "Cheeseburger Clásica",
    category: "burgerlicious",
    description:
      "Carne a la parrilla, queso americano fundido, pepinillos, tomate, cebolla y salsa especial.",
    price: 229,
    image: "/images/cheeseburger.jpg",
  },
  {
    id: "doble-cheeseburger",
    name: "Cheeseburger Especial",
    category: "burgerlicious",
    description:
      "Extra queso derretido, carne jugosa y vegetales frescos en pan suave con ajonjolí.",
    price: 255,
    image: "/images/cheeseburger-1.jpg",
  },

  // Kebabagreens
  {
    id: "apple-berry-salad",
    name: "Apple-Berry Salad",
    category: "kebabagreens",
    description:
      "Chicken shawarma sobre hojas frescas con manzana verde, fresas, zanahoria, pepino, nueces y queso.",
    price: 369,
    image: "/images/apple-berry-salad.jpg",
    tag: "Favorito",
  },
  {
    id: "mediterranean-salad",
    name: "Mediterranean Salad",
    category: "kebabagreens",
    description:
      "Chicken shawarma con garbanzos, queso feta, tomate, pepino, cebolla roja, aceitunas y perejil.",
    price: 359,
    image: "/images/mediterranean-salad.jpg",
  },
  {
    id: "athenas-salad",
    name: "Athenas Salad",
    category: "kebabagreens",
    description:
      "Ensalada fresca coronada con cordero sazonado, vegetales crujientes, aceitunas y queso feta.",
    price: 369,
    image: "/images/athenas-salad.jpg",
  },
  {
    id: "grape-feta-salad",
    name: "Grape-Feta Salad",
    category: "kebabagreens",
    description:
      "Combinación refrescante de uvas frescas, queso feta cremoso, pollo asado y mix verde.",
    price: 369,
    image: "/images/grape-feta-salad.jpg",
  },
  {
    id: "augustus-caesar-salad",
    name: "Augustus Caesar Salad",
    category: "kebabagreens",
    description:
      "Lechuga romana crujiente, pollo a la plancha, queso parmesano, crutones y aderezo César.",
    price: 319,
    image: "/images/augustus-caesar-salad.jpg",
  },
  {
    id: "don-quijote-salad",
    name: "Don Quijote Salad",
    category: "kebabagreens",
    description:
      "Inspiración fresca con pollo sazonado, vegetales de temporada y vinagreta artesanal.",
    price: 319,
    image: "/images/don-quijote-salad.jpg",
  },
  {
    id: "fried-chicken-salad",
    name: "Fried Chicken Salad",
    category: "kebabagreens",
    description:
      "Base de vegetales frescos con tiras de pollo crujiente recién frito y aderezo de tu elección.",
    price: 339,
    image: "/images/fried-chicken-salad.jpg",
  },
  {
    id: "ensalada-griega",
    name: "Ensalada Griega",
    category: "kebabagreens",
    description:
      "Pepino, tomate maduro, cebolla roja, aceitunas kalamata y queso feta con aceite de oliva.",
    price: 259,
    image: "/images/ensalada-griega.jpg",
    tag: "Vegetariano",
  },

  // Complementos
  {
    id: "papas-fritas",
    name: "Papas Fritas Sazonadas",
    category: "complementos",
    description:
      "Crujientes papas doradas con nuestro sazonador especial de la casa.",
    price: 95,
    image: "/images/papas-fritas.jpg",
    tag: "Vegetariano",
  },
  {
    id: "aros-de-cebolla",
    name: "Aros de Cebolla",
    category: "complementos",
    description:
      "Aros de cebolla empanizados y dorados a la perfección, servidos con salsa de la casa.",
    price: 115,
    image: "/images/aros-de-cebolla.jpg",
    tag: "Vegetariano",
  },
  // Kiddielicious
  {
    id: "chicken-fingers",
    name: "Chicken Fingers",
    category: "kiddielicious",
    description:
      "Crujientes tiras de pechuga de pollo acompañadas de salsa a elección.",
    price: 179,
    image: "/images/chicken-fingers.jpg",
  },
  {
    id: "humus",
    name: "Hummus Artesanal",
    category: "complementos",
    description:
      "Crema suave de garbanzo con tahini, aceite de oliva y especias, servida con pan pita.",
    price: 135,
    image: "/images/humus.jpg",
    tag: "Vegetariano",
  },
  {
    id: "felafel",
    name: "Orden de Felafel",
    category: "complementos",
    description:
      "Crujientes bolitas de garbanzo especiadas acompañadas de salsa fresca de yogur.",
    price: 145,
    image: "/images/felafel.jpg",
    tag: "Vegetariano",
  },
  {
    id: "qube",
    name: "Kibbeh (Qube)",
    category: "complementos",
    description:
      "Tradicionales kibbehs dorados y crujientes por fuera, rellenos de carne sazonada.",
    price: 155,
    image: "/images/qube.jpg",
  },
  {
    id: "caldo-hidalgo",
    name: "Caldo Hidalgo",
    category: "complementos",
    description:
      "Caldo reconfortante con pollo, verduras frescas, arroz y toque de cilantro y limón.",
    price: 185,
    image: "/images/caldo-hidalgo.jpg",
  },
  {
    id: "sopa-de-lentejas",
    name: "Sopa de Lentejas",
    category: "complementos",
    description:
      "Receta casera cremosa de lentejas condimentada con especias mediterráneas y limón.",
    price: 149,
    image: "/images/sopa-de-lentejas.jpg",
    tag: "Vegetariano",
  },
];

export function formatLempiras(amount: number): string {
  return `L ${amount.toFixed(2)}`;
}
