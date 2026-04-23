export type Product = {
  id: string;
  name: string;
  price: number;
  category: "Electronics" | "Fashion" | "Home" | "Beauty" | "Sports" | "Books";
  rating: number;
  image: string;
  description: string;
};

// Curated Unsplash photos that actually match each product.
// Using ?w=600&q=80&auto=format&fit=crop for fast, square-friendly delivery.
const u = (photoId: string) =>
  `https://images.unsplash.com/photo-${photoId}?w=600&h=600&q=80&auto=format&fit=crop`;

const make = (
  id: string,
  name: string,
  price: number,
  category: Product["category"],
  rating: number,
  description: string,
  image: string,
): Product => ({ id, name, price, category, rating, image, description });

export const products: Product[] = [
  // Electronics
  make("p1", "Wireless Noise-Cancel Headphones", 199.99, "Electronics", 4.7, "Immersive sound with 30h battery and active noise cancellation.", u("1505740420928-5e560c06d30e")),
  make("p2", "Smart Fitness Watch", 149.0, "Electronics", 4.5, "Track workouts, heart rate, and sleep with a vivid AMOLED display.", u("1523275335684-37898b6baf30")),
  make("p3", "4K Action Camera", 249.5, "Electronics", 4.4, "Waterproof 4K60 action cam with built-in stabilization.", u("1526170375885-4d8ecf77b99f")),
  make("p4", "Mechanical Keyboard RGB", 119.0, "Electronics", 4.6, "Hot-swappable switches with per-key RGB lighting.", u("1587829741301-dc798b83add3")),
  make("p5", "Ultra-Slim Laptop 14\"", 1099.0, "Electronics", 4.8, "Featherlight aluminum laptop with all-day battery.", u("1496181133206-80ce9b88a853")),
  make("p6", "Wireless Earbuds Pro", 89.0, "Electronics", 4.3, "Crisp audio, snug fit, and a compact charging case.", u("1606220588913-b3aacb4d2f46")),
  make("p7", "Portable Bluetooth Speaker", 59.0, "Electronics", 4.2, "Boomy bass and 12-hour playback in a rugged shell.", u("1608043152269-423dbba4e7e1")),
  make("p8", "Smartphone Gimbal", 99.0, "Electronics", 4.1, "Cinematic shots with 3-axis stabilization.", u("1574944985070-8f3ebc6b79d2")),

  // Fashion
  make("p9", "Classic Denim Jacket", 79.0, "Fashion", 4.4, "Timeless mid-wash denim with a relaxed fit.", u("1543076447-215ad9ba6923")),
  make("p10", "Minimalist Sneakers", 95.0, "Fashion", 4.6, "Soft leather upper with a cushioned sole.", u("1542291026-7eec264c27ff")),
  make("p11", "Leather Crossbody Bag", 129.0, "Fashion", 4.5, "Hand-finished leather with brass hardware.", u("1548036328-c9fa89d128fa")),
  make("p12", "Wool Beanie", 24.0, "Fashion", 4.2, "Cozy merino wool beanie for cold days.", u("1576871337632-b9aef4c17ab9")),
  make("p13", "Linen Summer Shirt", 49.0, "Fashion", 4.3, "Breathable linen with a tailored cut.", u("1602810318383-e386cc2a3ccf")),
  make("p14", "Aviator Sunglasses", 59.0, "Fashion", 4.5, "UV400 polarized lenses with a lightweight frame.", u("1572635196237-14b3f281503f")),
  make("p15", "Slim-Fit Chinos", 65.0, "Fashion", 4.1, "Stretch cotton chinos that move with you.", u("1473966968600-fa801b869a1a")),
  make("p16", "Wristwatch Automatic", 320.0, "Fashion", 4.7, "Sapphire crystal automatic watch with sunburst dial.", u("1524592094714-0f0654e20314")),

  // Home
  make("p17", "Aroma Diffuser", 39.0, "Home", 4.4, "Whisper-quiet ultrasonic diffuser with mood lighting.", u("1600612253971-422e7f7faeb6")),
  make("p18", "Memory Foam Pillow", 45.0, "Home", 4.6, "Contour support that keeps its shape all night.", u("1584100936595-c0654b55a2e2")),
  make("p19", "Ceramic Coffee Set", 35.0, "Home", 4.3, "Matte ceramic mug and pour-over set.", u("1495474472287-4d71bcdd2085")),
  make("p20", "LED Desk Lamp", 49.0, "Home", 4.5, "Adjustable color temperature and USB-C charging.", u("1507473885765-e6ed057f782c")),
  make("p21", "Cotton Throw Blanket", 55.0, "Home", 4.4, "Soft chunky-knit throw for any couch.", u("1600369671236-e74521d4b6ad")),
  make("p22", "Cast-Iron Skillet 12\"", 42.0, "Home", 4.8, "Pre-seasoned, naturally non-stick, and built to last.", u("1593618998160-e34014e67546")),
  make("p23", "Indoor Plant Set (3)", 38.0, "Home", 4.2, "Easy-care plants in modern ceramic pots.", u("1485955900006-10f4d324d411")),
  make("p24", "Bamboo Cutting Board", 22.0, "Home", 4.1, "Sustainable bamboo with juice grooves.", u("1594528078632-fa392c8197e8")),

  // Beauty
  make("p25", "Vitamin C Serum", 28.0, "Beauty", 4.5, "Brightening serum with hyaluronic acid.", u("1556228720-195a672e8a03")),
  make("p26", "Matte Lipstick Set", 34.0, "Beauty", 4.4, "Six richly pigmented long-wear shades.", u("1586495777744-4413f21062fa")),
  make("p27", "Hair Dryer Pro", 119.0, "Beauty", 4.6, "Ionic blow dryer with diffuser attachment.", u("1522338242992-e1a54906a8da")),
  make("p28", "Skincare Gift Box", 79.0, "Beauty", 4.7, "Curated routine for radiant skin.", u("1571781926291-c477ebfd024b")),

  // Sports
  make("p29", "Yoga Mat Premium", 49.0, "Sports", 4.6, "Extra-thick non-slip mat for daily practice.", u("1592432678016-e910b452f9a2")),
  make("p30", "Adjustable Dumbbells", 299.0, "Sports", 4.7, "Replaces 15 sets in a compact footprint.", u("1517836357463-d25dfeac3438")),
  make("p31", "Running Shoes Lite", 110.0, "Sports", 4.5, "Responsive cushioning for everyday miles.", u("1542291026-7eec264c27ff")),
  make("p32", "Insulated Water Bottle", 25.0, "Sports", 4.4, "Keeps drinks cold for 24h, hot for 12h.", u("1602143407151-7111542de6e8")),

  // Books
  make("p33", "Bestseller Novel: Tides", 18.0, "Books", 4.5, "A sweeping saga of family and the sea.", u("1544947950-fa07a98d237f")),
  make("p34", "Cookbook: Plant Forward", 27.0, "Books", 4.6, "120 recipes celebrating seasonal produce.", u("1589998059171-988d887df646")),
  make("p35", "Atomic Productivity", 22.0, "Books", 4.7, "Build small habits that compound.", u("1532012197267-da84d127e765")),
  make("p36", "The Design Reader", 32.0, "Books", 4.4, "Essays on craft, type, and product.", u("1519682337058-a94d519337bc")),
];

export const categories: Array<Product["category"] | "All"> = [
  "All", "Electronics", "Fashion", "Home", "Beauty", "Sports", "Books",
];