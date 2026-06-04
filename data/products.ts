export interface Product {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  price: string;
  originalPrice?: string;
  category: "iphone" | "android" | "refurbished" | "accessories";
  condition: "New" | "Refurbished" | "Used";
  images: string[];
  specs: { label: string; value: string }[];
  badge?: string;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: "iphone-16-pro-max",
    name: "iPhone 16 Pro Max",
    shortDescription: "Titanium. So strong. So light. So Pro.",
    description:
      "The iPhone 16 Pro Max features a stunning 6.9-inch Super Retina XDR display with ProMotion technology, the all-new A18 Pro chip with hardware ray tracing, and the most advanced camera system ever in an iPhone. With a titanium design and incredible battery life, this is the ultimate iPhone experience.",
    price: "₹1,59,900",
    category: "iphone",
    condition: "New",
    badge: "Latest",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1695048133142-1a20484429be?w=800&q=80",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80",
    ],
    specs: [
      { label: "Display", value: "6.9-inch Super Retina XDR" },
      { label: "Chip", value: "A18 Pro" },
      { label: "Storage", value: "256GB / 512GB / 1TB" },
      { label: "Camera", value: "48MP Fusion + 12MP Ultra Wide" },
      { label: "Battery", value: "Up to 33 hours video playback" },
      { label: "OS", value: "iOS 18" },
    ],
  },
  {
    id: "iphone-16-pro",
    name: "iPhone 16 Pro",
    shortDescription: "A camera that captures your wildest imagination.",
    description:
      "iPhone 16 Pro features a gorgeous 6.3-inch Super Retina XDR display, the powerful A18 Pro chip, and a pro camera system with 48MP Fusion camera. The titanium design makes it both incredibly strong and beautifully light.",
    price: "₹1,34,900",
    category: "iphone",
    condition: "New",
    badge: "New",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80",
    ],
    specs: [
      { label: "Display", value: "6.3-inch Super Retina XDR" },
      { label: "Chip", value: "A18 Pro" },
      { label: "Storage", value: "128GB / 256GB / 512GB / 1TB" },
      { label: "Camera", value: "48MP Fusion Camera System" },
      { label: "Battery", value: "Up to 27 hours video playback" },
      { label: "OS", value: "iOS 18" },
    ],
  },
  {
    id: "iphone-15",
    name: "iPhone 15",
    shortDescription: "A total powerhouse. Naturally.",
    description:
      "iPhone 15 brings Dynamic Island, the 48MP camera, and the incredible A16 Bionic chip. With the USB-C connector and amazing battery life, iPhone 15 is a giant leap forward.",
    price: "₹79,900",
    category: "iphone",
    condition: "New",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=800&q=80",
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800&q=80",
    ],
    specs: [
      { label: "Display", value: "6.1-inch Super Retina XDR" },
      { label: "Chip", value: "A16 Bionic" },
      { label: "Storage", value: "128GB / 256GB / 512GB" },
      { label: "Camera", value: "48MP Main + 12MP Ultra Wide" },
      { label: "Battery", value: "Up to 20 hours video playback" },
      { label: "OS", value: "iOS 18" },
    ],
  },
  {
    id: "samsung-s24-ultra",
    name: "Samsung Galaxy S24 Ultra",
    shortDescription: "Epic in every way. The ultimate Galaxy AI phone.",
    description:
      "The Galaxy S24 Ultra redefines what a smartphone can do. With a built-in S Pen, 200MP camera, Snapdragon 8 Gen 3 processor, and Galaxy AI features, this is Samsung's most powerful phone yet.",
    price: "₹1,29,999",
    category: "android",
    condition: "New",
    badge: "Hot",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80",
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800&q=80",
    ],
    specs: [
      { label: "Display", value: '6.8" QHD+ Dynamic AMOLED 2X' },
      { label: "Chip", value: "Snapdragon 8 Gen 3" },
      { label: "Storage", value: "256GB / 512GB / 1TB" },
      { label: "Camera", value: "200MP Main Camera" },
      { label: "Battery", value: "5000 mAh" },
      { label: "OS", value: "Android 14" },
    ],
  },
  {
    id: "iphone-13-refurb",
    name: "iPhone 13 (Refurbished)",
    shortDescription: "Premium performance. Certified quality.",
    description:
      "This certified refurbished iPhone 13 has been professionally restored to excellent working condition. It comes with a new battery, pristine screen, and full functionality — at a fraction of the original price. Every phone is tested and verified by our experts.",
    price: "₹44,999",
    originalPrice: "₹59,900",
    category: "refurbished",
    condition: "Refurbished",
    badge: "Best Value",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=800&q=80",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80",
    ],
    specs: [
      { label: "Display", value: "6.1-inch Super Retina XDR" },
      { label: "Chip", value: "A15 Bionic" },
      { label: "Storage", value: "128GB" },
      { label: "Camera", value: "12MP Dual Camera" },
      { label: "Condition", value: "Grade A Refurbished" },
      { label: "Warranty", value: "6 Months Store Warranty" },
    ],
  },
  {
    id: "iphone-12-refurb",
    name: "iPhone 12 (Refurbished)",
    shortDescription: "5G speed. Ceramic Shield. A masterpiece.",
    description:
      "Refurbished iPhone 12 with 5G connectivity, Ceramic Shield front cover, and A14 Bionic chip. Thoroughly tested and certified. Perfect for those wanting a premium iPhone experience on a budget.",
    price: "₹34,999",
    originalPrice: "₹49,900",
    category: "refurbished",
    condition: "Refurbished",
    images: [
      "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=800&q=80",
      "https://images.unsplash.com/photo-1607936854279-55e8a4c64888?w=800&q=80",
    ],
    specs: [
      { label: "Display", value: "6.1-inch Super Retina XDR" },
      { label: "Chip", value: "A14 Bionic" },
      { label: "Storage", value: "64GB / 128GB" },
      { label: "Camera", value: "12MP Dual Camera" },
      { label: "Condition", value: "Grade A Refurbished" },
      { label: "Warranty", value: "6 Months Store Warranty" },
    ],
  },
  {
    id: "airpods-pro-2",
    name: "AirPods Pro (2nd Gen)",
    shortDescription: "Next-level Active Noise Cancellation.",
    description:
      "AirPods Pro (2nd generation) deliver up to 2x more Active Noise Cancellation than before, plus Adaptive Transparency, Personalized Spatial Audio, and all-day comfort.",
    price: "₹24,900",
    category: "accessories",
    condition: "New",
    badge: "Popular",
    images: [
      "https://images.unsplash.com/photo-1606741965429-02919b2e0b5a?w=800&q=80",
      "https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?w=800&q=80",
    ],
    specs: [
      { label: "Chip", value: "Apple H2" },
      { label: "ANC", value: "Up to 2x improvement" },
      { label: "Battery", value: "6 hrs + 30 hrs with case" },
      { label: "Connectivity", value: "Bluetooth 5.3" },
      { label: "Resistance", value: "IP54 dust & water resistant" },
    ],
  },
  {
    id: "magsafe-charger",
    name: "MagSafe Charger",
    shortDescription: "Fast, wireless, magnetically aligned.",
    description:
      "The MagSafe Charger connects magnetically to MagSafe-compatible iPhone models, delivering fast, efficient wireless charging with perfect alignment every time.",
    price: "₹3,900",
    category: "accessories",
    condition: "New",
    images: [
      "https://images.unsplash.com/photo-1618478594486-c65b899c4936?w=800&q=80",
      "https://images.unsplash.com/photo-1586495777744-4e6232bf2177?w=800&q=80",
    ],
    specs: [
      { label: "Power", value: "Up to 15W wireless" },
      { label: "Compatibility", value: "iPhone 12 and later" },
      { label: "Connector", value: "USB-C" },
      { label: "Cable Length", value: "1 meter" },
    ],
  },
  {
    id: "pixel-8-pro",
    name: "Google Pixel 8 Pro",
    shortDescription: "The most powerful Pixel ever. Pure Android AI.",
    description:
      "Google Pixel 8 Pro features the Google Tensor G3 chip, a brilliant 6.7-inch display, and the most advanced Pixel camera yet. With 7 years of OS updates and Google AI built in, it's the ultimate Android experience.",
    price: "₹89,999",
    category: "android",
    condition: "New",
    images: [
      "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=800&q=80",
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800&q=80",
    ],
    specs: [
      { label: "Display", value: "6.7-inch LTPO OLED" },
      { label: "Chip", value: "Google Tensor G3" },
      { label: "Storage", value: "128GB / 256GB / 512GB / 1TB" },
      { label: "Camera", value: "50MP Main + 48MP Ultra Wide" },
      { label: "Battery", value: "5050 mAh" },
      { label: "Updates", value: "7 years OS guaranteed" },
    ],
  },
];

export const categories = [
  {
    id: "iphone",
    label: "iPhones",
    subtitle: "Latest & classic models",
    icon: "/icons/apple.svg",
    count: 3,
  },
  {
    id: "android",
    label: "Android",
    subtitle: "Top Android flagships",
    icon: "/icons/android.svg",
    count: 2,
  },
  {
    id: "refurbished",
    label: "Refurbished",
    subtitle: "Certified quality, lower price",
    icon: "/icons/iphone.png",
    count: 2,
  },
  {
    id: "accessories",
    label: "Accessories",
    subtitle: "Cases, chargers & more",
    icon: "/icons/headphones.png",
    count: 2,
  },
];

export const reviews = [
  {
    id: 1,
    name: "Rahul Sharma",
    location: "Khatima",
    rating: 5,
    text: "Best phone shop in Khatima! Got my iPhone 15 Pro at an amazing price. The team was very helpful and honest about the specs. Highly recommended!",
    product: "iPhone 15 Pro",
    initials: "RS",
  },
  {
    id: 2,
    name: "Priya Singh",
    location: "Rudrapur",
    rating: 5,
    text: "Bought a refurbished iPhone 13 and it's working perfectly. Felt like a brand new phone. The warranty service gave me confidence. Will buy again!",
    product: "iPhone 13 Refurbished",
    initials: "PS",
  },
  {
    id: 3,
    name: "Amit Kumar",
    location: "Haldwani",
    rating: 5,
    text: "WhatsApp inquiry was super fast. Got all details in minutes and the phone was delivered safely. Premium experience from start to finish.",
    product: "Samsung Galaxy S24",
    initials: "AK",
  },
  {
    id: 4,
    name: "Sneha Rawat",
    location: "Pithoragarh",
    rating: 5,
    text: "Trusted store! I was skeptical about buying refurbished but iPhone Hub changed my mind. My iPhone 12 looks and works like new. Love it!",
    product: "iPhone 12 Refurbished",
    initials: "SR",
  },
  {
    id: 5,
    name: "Deepak Joshi",
    location: "Tanakpur",
    rating: 5,
    text: "Got AirPods Pro here. Original product, sealed box, great price. The shop has a very premium feel. Best mobile accessories in the area!",
    product: "AirPods Pro 2",
    initials: "DJ",
  },
  {
    id: 6,
    name: "Kavita Bisht",
    location: "Champawat",
    rating: 5,
    text: "Amazing customer service! They helped me choose between two phones and gave honest advice. No pushy selling. Very transparent and reliable.",
    product: "iPhone 16",
    initials: "KB",
  },
  {
    id: 7,
    name: "Vikram Pant",
    location: "Lohaghat",
    rating: 5,
    text: "The refurbished phone exchange was smooth and fair. Got a great price for my old phone. iPhone Hub is the go-to store for all mobile needs!",
    product: "iPhone 14 Pro",
    initials: "VP",
  },
  {
    id: 8,
    name: "Meena Arya",
    location: "Khatima",
    rating: 5,
    text: "My son recommended iPhone Hub and I'm glad I came here. Staff explained everything clearly. Got exactly what I needed at the right price.",
    product: "iPhone 15",
    initials: "MA",
  },
];

export const WHATSAPP_NUMBER = "9758515884";
