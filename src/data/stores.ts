export interface Product {
  id: number
  storeId: string
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
}

export interface Store {
  id: string
  name: string
  tagline: string
  description: string
  icon: string
  color: string
  products: Product[]
}

const stores: Store[] = [
  {
    id: 'electronics',
    name: 'Varshi Electronics',
    tagline: 'Cutting-edge tech for modern living',
    description:
      'Discover the latest in consumer electronics, smart home devices, and premium audio equipment curated for tech enthusiasts.',
    icon: '⚡',
    color: 'indigo',
    products: [
      {
        id: 101,
        storeId: 'electronics',
        name: 'Wireless Noise-Cancelling Headphones',
        image: '/placeholder.png',
        shortDescription:
          'Studio-quality sound with 40-hour battery life and adaptive noise cancellation.',
        description:
          'Experience music the way it was meant to be heard. These premium wireless headphones feature adaptive noise cancellation technology that adjusts to your environment in real time. With 40 hours of battery life, Bluetooth 5.3, and memory foam ear cushions, every listening session is a luxury. Foldable design makes them perfect for travel.',
        price: 249,
      },
      {
        id: 102,
        storeId: 'electronics',
        name: 'Smart Home Hub',
        image: '/placeholder.png',
        shortDescription:
          'Control your entire smart home ecosystem from one elegant device.',
        description:
          'The ultimate smart home hub integrates with over 10,000 devices across all major ecosystems including Matter, Zigbee, and Z-Wave. The 5-inch touchscreen provides at-a-glance control of lighting, temperature, security, and entertainment. Built-in privacy mode physically disconnects microphones when not in use.',
        price: 179,
      },
      {
        id: 103,
        storeId: 'electronics',
        name: '4K Portable Projector',
        image: '/placeholder.png',
        shortDescription:
          'Cinema-quality 4K projection anywhere with built-in streaming.',
        description:
          'Turn any surface into a 200-inch screen. This compact 4K laser projector delivers 2,500 lumens of brightness with a contrast ratio of 3,000:1. Built-in Android TV gives you access to all your favorite streaming services. The USB-C power input and 3-hour battery make it truly portable for backyard movies or boardroom presentations.',
        price: 699,
      },
    ],
  },
  {
    id: 'fashion',
    name: 'Varshi Fashion',
    tagline: 'Style that speaks for itself',
    description:
      'Explore timeless fashion essentials and statement pieces crafted from premium sustainable materials for the conscious wardrobe.',
    icon: '✦',
    color: 'rose',
    products: [
      {
        id: 201,
        storeId: 'fashion',
        name: 'Merino Wool Blazer',
        image: '/placeholder.png',
        shortDescription:
          'Effortlessly sharp blazer in 100% Australian Merino wool.',
        description:
          'Elevate any outfit with this tailored single-breasted blazer cut from 100% fine Merino wool. The breathable, wrinkle-resistant fabric transitions seamlessly from the office to dinner. Available in charcoal, navy, and camel, with a half-canvas construction for a refined drape that improves with wear. Ethically sourced and fully lined.',
        price: 385,
      },
      {
        id: 202,
        storeId: 'fashion',
        name: 'Premium Leather Tote',
        image: '/placeholder.png',
        shortDescription:
          'Full-grain leather tote with structured silhouette and suede lining.',
        description:
          'Handcrafted from full-grain vegetable-tanned leather, this structured tote only gets more beautiful over time. The interior features a suede lining, three slip pockets, a zip pocket, and a padded 15-inch laptop sleeve. Solid brass hardware and reinforced handles ensure decades of daily use. Each bag is uniquely marked by the natural character of the hide.',
        price: 495,
      },
      {
        id: 203,
        storeId: 'fashion',
        name: 'Organic Cotton Everyday Shirt',
        image: '/placeholder.png',
        shortDescription:
          'Relaxed-fit shirt in GOTS-certified organic cotton. Feels like a second skin.',
        description:
          'Made from GOTS-certified 200gsm organic cotton, this everyday shirt is as kind to the planet as it is comfortable to wear. The relaxed fit and boxy silhouette pair effortlessly with everything in your wardrobe. Pre-washed for instant softness, it maintains its shape wash after wash. Available in 8 versatile colors.',
        price: 89,
      },
    ],
  },
  {
    id: 'home',
    name: 'Varshi Home',
    tagline: 'Beautiful spaces, beautifully made',
    description:
      'Transform your living spaces with artisan home goods, premium textiles, and thoughtfully designed furniture that lasts a lifetime.',
    icon: '◈',
    color: 'amber',
    products: [
      {
        id: 301,
        storeId: 'home',
        name: 'Handwoven Wool Throw Blanket',
        image: '/placeholder.png',
        shortDescription:
          'Artisan-woven throw in undyed natural wool. Soft, warm, and one-of-a-kind.',
        description:
          'Each throw is hand-woven by artisans in the highlands using traditional looms and undyed natural wool sourced from heritage breed sheep. The large 140×200cm size is generous enough for two, and the chunky open weave provides warmth without weight. No two throws are exactly alike, making every piece a unique heirloom.',
        price: 195,
      },
      {
        id: 302,
        storeId: 'home',
        name: 'Solid Oak Dining Table',
        image: '/placeholder.png',
        shortDescription:
          'Heirloom-quality solid oak table with a hand-rubbed oil finish. Seats 6–8.',
        description:
          'Built to last generations, this dining table is crafted entirely from sustainably sourced solid white oak. The hand-rubbed natural oil finish highlights the wood grain and is easy to maintain. At 200×95cm, it comfortably seats six, or eight with the optional extension leaf. Mortise-and-tenon joinery provides structural integrity without metal fasteners.',
        price: 1850,
      },
      {
        id: 303,
        storeId: 'home',
        name: 'Ceramic Pour-Over Coffee Set',
        image: '/placeholder.png',
        shortDescription:
          'Studio-made ceramic dripper, carafe, and two mugs. A ritual in every cup.',
        description:
          'This complete pour-over set is wheel-thrown by a small studio ceramics collective. Each piece features a matte glaze in warm earth tones and is fired at high temperature for durability. The set includes a 6-cup carafe, a dripper with a built-in filter mesh, and two 300ml mugs. Dishwasher safe, though hand-washing is recommended to preserve the glaze.',
        price: 145,
      },
    ],
  },
]

export function getAllProducts(): Product[] {
  return stores.flatMap((store) => store.products)
}

export function getProduct(productId: number): Product | undefined {
  return getAllProducts().find((p) => p.id === productId)
}

export function getStore(storeId: string): Store | undefined {
  return stores.find((s) => s.id === storeId)
}

export default stores
