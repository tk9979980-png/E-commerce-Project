// products-data.js - Unified Luxury E-Commerce Product Database

const products = [
  {
    id: "luxury-headphones",
    name: "Aether Sound ANC Headphones",
    brand: "Aether",
    category: "Audio",
    originalPrice: 449.99,
    discountPrice: 389.99,
    rating: 4.8,
    reviewCount: 142,
    badge: "Best Seller",
    stockStatus: "In Stock",
    stockCount: 18,
    sizes: ["Standard", "Pro (Leather Case)"],
    colors: [
      { name: "Obsidian Black", hex: "#1c1c1e" },
      { name: "Champagne Gold", hex: "#d4af37" },
      { name: "Satin Silver", hex: "#e5e5ea" }
    ],
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
    description: "Experience absolute acoustic purity with the Aether Sound. Designed for elite audiophiles, these headphones feature custom-engineered 40mm beryllium drivers, active hybrid noise cancellation, and a battery life of up to 45 hours.",
    features: [
      "Hybrid Active Noise Cancellation (up to 40dB)",
      "40mm Custom Beryllium Dynamic Drivers",
      "High-Resolution Wireless Audio with LDAC support",
      "Handcrafted Italian leather headband and memory foam cups",
      "Acoustic calibration based on ear canal structure"
    ],
    specifications: {
      "Frequency Response": "5Hz - 40,000Hz",
      "Connectivity": "Bluetooth 5.2 / 3.5mm Jack / USB-C Audio",
      "Battery Life": "45 Hours (ANC Off) / 32 Hours (ANC On)",
      "Charging Time": "1.5 Hours (15 min charge = 6 hours playback)",
      "Weight": "285g",
      "Water Resistance": "IPX4 Sweat and Splash Proof"
    },
    reviews: [
      { user: "Alexander V.", rating: 5, date: "2026-05-12", comment: "The soundstage is wide, and the materials feel incredibly premium. Easily outperforms my previous high-end headphones." },
      { user: "Sophia L.", rating: 4, date: "2026-06-02", comment: "Incredible noise isolation. Perfect for long flights. The gold finish is gorgeous but fingerprint-prone." },
      { user: "Marcus K.", rating: 5, date: "2026-06-25", comment: "Beryllium drivers really make a difference. The bass is controlled, and the highs are crisp without sibilance." }
    ]
  },
  {
    id: "luxury-watch",
    name: "Chronos Horizon Chronograph",
    brand: "Chronos",
    category: "Wearables",
    originalPrice: 899.99,
    discountPrice: 749.99,
    rating: 4.9,
    reviewCount: 88,
    badge: "Limited Edition",
    stockStatus: "Low Stock",
    stockCount: 5,
    sizes: ["40mm", "44mm"],
    colors: [
      { name: "Emerald Green", hex: "#0b3c20" },
      { name: "Classic Gold/Black", hex: "#1c1917" },
      { name: "Midnight Navy", hex: "#1d2d44" }
    ],
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
    description: "The Chronos Horizon merges timeless horology with modern smart capabilities. Encased in Aerospace Grade-5 Titanium with a scratch-resistant sapphire crystal glass, it features automatic mechanical movement paired with a micro-OLED health tracking sub-dial.",
    features: [
      "Hybrid Automatic Mechanical & Smart Movement",
      "Aerospace Grade-5 Titanium Outer Case",
      "Dual-layered Sapphire Crystal with AR coating",
      "Integrated Heart Rate, SpO2, and Sleep analytics",
      "Waterproof depth rating of up to 100 meters (10 ATM)"
    ],
    specifications: {
      "Case Material": "Grade-5 Titanium",
      "Glass Type": "Domed Sapphire Crystal",
      "Smart Battery Life": "Up to 14 days (Mechanical clockwork runs indefinitely)",
      "Strap Width": "22mm Quick-Release Leather & Titanium straps included",
      "Water Resistance": "100m / 10 ATM",
      "Sensors": "Optical Heart Rate, Accelerometer, Gyroscope, Ambient Light"
    },
    reviews: [
      { user: "David E.", rating: 5, date: "2026-04-18", comment: "Stunning timepiece. It looks like a classic luxury Swiss watch but keeps me connected. Battery life on the smart functions is exceptional." },
      { user: "Elena R.", rating: 5, date: "2026-05-30", comment: "The green emerald dial looks absolutely mesmerizing under direct sunlight. Extremely comfortable titanium bracelet." }
    ]
  },
  {
    id: "minimalist-keyboard",
    name: "Nebula Mechanical Keyboard",
    brand: "Vortex",
    category: "Tech",
    originalPrice: 279.99,
    discountPrice: 229.99,
    rating: 4.7,
    reviewCount: 204,
    badge: "Hot",
    stockStatus: "In Stock",
    stockCount: 32,
    sizes: ["75% Layout", "100% Full-Size"],
    colors: [
      { name: "Lunar Gray", hex: "#4a4a4a" },
      { name: "Alabaster White", hex: "#f4f4f4" }
    ],
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80",
    description: "Designed for premium typing tactile feedback, the Nebula features a solid CNC-milled aluminum chassis, double-gasket mounting, hot-swappable custom linear jade switches, and sound-dampening IXPE foam layers for an acoustic signature that sounds like raindrops.",
    features: [
      "Solid CNC-Machined Aluminum Body",
      "Double Gasket Mounted Structure for flexible typing",
      "Pre-lubed Custom Jade Linear Switches (Hot-swappable)",
      "Premium Dye-Sublimation PBT Keycaps (Cherry profile)",
      "Tri-mode connectivity: 2.4Ghz, Bluetooth 5.1, USB-C"
    ],
    specifications: {
      "Case Type": "Anodized 6063 Aluminum",
      "Switch Lifespan": "80 Million Keystrokes",
      "Battery": "4000mAh Lithium Polymer",
      "Backlight": "South-Facing RGB LEDs (18 customizable modes)",
      "Polling Rate": "1000Hz in Wired and 2.4G modes",
      "Weight": "1.65kg (3.6 lbs)"
    },
    reviews: [
      { user: "Jonathan D.", rating: 5, date: "2026-06-01", comment: "Sounds absolutely creamy! The gasket mount gives a lovely soft bounce. Heavy weight keeps it solid on the desk." },
      { user: "Sarah M.", rating: 4, date: "2026-06-15", comment: "Top-tier typing experience. Deducted one star because the custom software setup for lighting configurations was slightly buggy." }
    ]
  },
  {
    id: "smart-speaker",
    name: "Aura Spatial Sound Globe",
    brand: "Aether",
    category: "Audio",
    originalPrice: 349.99,
    discountPrice: 299.99,
    rating: 4.6,
    reviewCount: 96,
    badge: "New",
    stockStatus: "In Stock",
    stockCount: 22,
    sizes: ["Standard Studio"],
    colors: [
      { name: "Charcoal Mesh", hex: "#2b2b2b" },
      { name: "Nordic Snow", hex: "#efefef" }
    ],
    image: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=800&auto=format&fit=crop&q=80",
    description: "Aura is a smart, room-filling spatial audio speaker housed inside a hand-blown glass dome. Using real-time acoustic room mapping, it continuously tunes its five drivers and dedicated downward-firing subwoofer to output pure 3D surround sound.",
    features: [
      "360-Degree Spatial Audio Projection",
      "Real-Time Adaptive Acoustic Calibration",
      "Stunning hand-blown optical glass design with breathing ambient light",
      "Voice assistant integrated (Alexa, Google Assistant, Siri Airplay 2)",
      "Capacitive glass touch controls on top panel"
    ],
    specifications: {
      "Amplifiers": "6 Class-D Digital Amplifiers",
      "Speakers": "1 Woofer, 3 Mid-range tweeters, 2 Spatial beam tweeters",
      "Wireless Protocol": "Wi-Fi 6 / Bluetooth 5.0 / AirPlay 2 / Spotify Connect",
      "Dimensions": "20cm x 20cm x 24cm",
      "Power Source": "100-240V AC adapter",
      "Audio Formats": "FLAC, ALAC, WAV, AAC, MP3, Dolby Atmos"
    },
    reviews: [
      { user: "Lukas P.", rating: 5, date: "2026-05-20", comment: "An art piece that sounds incredible. The atmospheric lighting changes based on the music tempo. Perfect room filler." }
    ]
  },
  {
    id: "premium-drone",
    name: "Apex 8K Cinematic Drone",
    brand: "Skyline",
    category: "Tech",
    originalPrice: 1599.99,
    discountPrice: 1399.99,
    rating: 4.9,
    reviewCount: 64,
    badge: "Sale",
    stockStatus: "In Stock",
    stockCount: 10,
    sizes: ["Fly More Combo", "Professional Set"],
    colors: [
      { name: "Tactical Gray", hex: "#3a3d40" }
    ],
    image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=800&auto=format&fit=crop&q=80",
    description: "Capture the world in breathtaking detail. The Apex drone features a Hasselblad 1-inch CMOS sensor, true 8K HDR video recording, 3-axis mechanical gimbal stabilization, and an omnidirectional obstacle avoidance radar system that ensures smooth flights even in dense forests.",
    features: [
      "8K Ultra-HDR Video at 60fps / 4K Slow-mo at 120fps",
      "1-Inch CMOS Sensor with adjustable aperture (f/2.8 - f/11)",
      "45-minute continuous flight time per battery pack",
      "OcuSync 4.0 transmission system for 15km video range",
      "Omnidirectional obstacle sensing radar with automated APAS 5.0 auto-routing"
    ],
    specifications: {
      "Camera Sensor": "1-inch CMOS, Effective Pixels: 20 MP",
      "Max Flight Time": "45 mins (no wind)",
      "Max Wind Resistance": "12 m/s",
      "Storage": "8GB Internal + up to 1TB MicroSD",
      "Battery Capacity": "5000 mAh LiPo 4S",
      "Weight": "795g"
    },
    reviews: [
      { user: "Oliver T.", rating: 5, date: "2026-03-11", comment: "The video output is cinema grade. Dynamic range is outstanding. Safe and stable even in coastal winds." }
    ]
  },
  {
    id: "luxury-chair",
    name: "Zephyr Ergonomic Office Throne",
    brand: "ErgoLux",
    category: "Furniture",
    originalPrice: 1199.99,
    discountPrice: 949.99,
    rating: 4.8,
    reviewCount: 115,
    badge: "Ergonomic Gold",
    stockStatus: "Low Stock",
    stockCount: 4,
    sizes: ["Standard Size", "XL Wide-Fit"],
    colors: [
      { name: "Cosmic Charcoal", hex: "#232329" },
      { name: "Alabaster White/Gold", hex: "#e7e5e4" }
    ],
    image: "https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?w=800&auto=format&fit=crop&q=80",
    description: "Redefine comfort during long work sessions. Crafted with dynamic lumbar support, breathable self-adjusting mesh backing, and carbon fiber armrests, the Zephyr conforms to your spine automatically to distribute pressure points uniformly.",
    features: [
      "Adaptive Spine-Tracking Backrest",
      "Italian Breathable Mesh Filament with climate control",
      "4D Adjustable Carbon Fiber Armrests",
      "Class 4 Heavy Duty Gas Lift Cylinder",
      "135-Degree Synchronous Recline and Tilt Lock"
    ],
    specifications: {
      "Frame Material": "Polished Aluminum Alloy & Carbon Fiber",
      "Mesh Tech": "Elastomeric Filament Mesh",
      "Weight Capacity": "150 kg (330 lbs)",
      "Recline Range": "90° to 135°",
      "Seat Depth Adjustment": "50mm range",
      "Casters": "65mm PU-coated silent casters"
    },
    reviews: [
      { user: "Sophia G.", rating: 5, date: "2026-05-15", comment: "No more lower back pain. It adjusts automatically as I lean forward or recline. Worth every penny." }
    ]
  },
  {
    id: "luxury-wallet",
    name: "Vanguard Leather RFID Wallet",
    brand: "ErgoLux",
    category: "Lifestyle",
    originalPrice: 129.99,
    discountPrice: 99.99,
    rating: 4.7,
    reviewCount: 310,
    badge: "Popular",
    stockStatus: "In Stock",
    stockCount: 45,
    sizes: ["Slim Profile", "Bifold Plus"],
    colors: [
      { name: "Saddle Tan", hex: "#8b5a2b" },
      { name: "Noir Black", hex: "#000000" }
    ],
    image: "https://images.unsplash.com/photo-1627124765138-04e4c9657f20?w=800&auto=format&fit=crop&q=80",
    description: "The Vanguard is a ultra-slim wallet featuring hand-stitched premium full-grain Horween leather combined with a grade-5 titanium RFID blocking card chamber. Press the bottom quick-access trigger to cascade your cards beautifully.",
    features: [
      "Horween full-grain vegetable-tanned leather exterior",
      "Quick-Access card ejector button mechanism",
      "Military-grade RFID blocking technology",
      "Stores up to 12 cards and 10 banknotes in cash strap",
      "Lifetime stitching warranty"
    ],
    specifications: {
      "Metal Chamber": "Grade 5 Aerospace Titanium",
      "Capacity": "1-12 Cards + Cash",
      "Thickness": "Only 0.8 cm",
      "Weight": "60g",
      "Dimensions": "10.5cm x 6.5cm"
    },
    reviews: [
      { user: "Michael B.", rating: 5, date: "2026-06-19", comment: "The leather smells amazing and patinas beautifully. Ejector mechanism works perfectly every single time." }
    ]
  },
  {
    id: "luxury-backpack",
    name: "Venture Waterproof Tech Pack",
    brand: "Skyline",
    category: "Lifestyle",
    originalPrice: 249.99,
    discountPrice: 189.99,
    rating: 4.8,
    reviewCount: 167,
    badge: "Sale",
    stockStatus: "In Stock",
    stockCount: 20,
    sizes: ["20L Everyday", "30L Travel Pro"],
    colors: [
      { name: "Shadow Black", hex: "#1f2022" },
      { name: "Olive Drab", hex: "#556b2f" }
    ],
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80",
    description: "A weatherproof fortress for your valuable gear. Built using ballistic Cordura fabric, waterproof YKK Aquaguard zippers, and padded laptop pods, the Venture backpack includes hidden compartments, built-in USB power pass-throughs, and premium magnetic Fidlock buckles.",
    features: [
      "1680D Ballistic Weatherproof Cordura Fabric",
      "German Fidlock Magnetic V-Buckles for fast open/close",
      "Suspended 16-inch laptop pocket with impact-absorbing foam",
      "Luggage pass-through strap for seamless airport transits",
      "Ergonomic load-lifter straps and chest buckle"
    ],
    specifications: {
      "Capacity": "22 Liters",
      "Material": "Cordura 1680D & Hypalon panels",
      "Zippers": "YKK AquaGuard (Water-repellent)",
      "Laptop Pocket": "Fits up to 16-inch Macbook Pro",
      "Dimensions": "48cm x 30cm x 18cm",
      "Weight": "1.1kg"
    },
    reviews: [
      { user: "Chloe P.", rating: 4, date: "2026-04-22", comment: "Outstanding organization layout. Pockets for everything. The magnetic clasps feel like pure magic to open." }
    ]
  },
  {
    id: "smart-glasses",
    name: "Vision Smart HUD Glasses",
    brand: "Aether",
    category: "Wearables",
    originalPrice: 599.99,
    discountPrice: 499.99,
    rating: 4.5,
    reviewCount: 73,
    badge: "Futuristic",
    stockStatus: "In Stock",
    stockCount: 15,
    sizes: ["Standard Fit"],
    colors: [
      { name: "Gloss Obsidian", hex: "#0c0c0e" },
      { name: "Clear Tech Ice", hex: "#d1d5db" }
    ],
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&auto=format&fit=crop&q=80",
    description: "Step into augmented reality. The Vision smart glasses utilize a micro-LED projector to display navigation, notifications, and telemetry directly in your line of sight. Includes bone-conduction stereo audio and HD front cameras with privacy indicator light.",
    features: [
      "High-contrast Micro-LED HUD projection",
      "Dual bone-conduction audio transducers",
      "12MP Ultra-wide camera with physical privacy shutter",
      "Hands-free voice dialing, navigation, and calendar reminders",
      "Interchangeable blue-light blocking and prescription lenses"
    ],
    specifications: {
      "Display Resolution": "640x360 pixels per eye HUD",
      "RAM / Storage": "2GB RAM / 32GB Flash Storage",
      "Battery Life": "8 Hours active usage / 24 Hours standby",
      "Weight": "78g (extremely light for HUD glasses)",
      "Operating System": "Aether HUD OS (iOS & Android compatible)"
    },
    reviews: [
      { user: "Justin W.", rating: 5, date: "2026-06-03", comment: "The maps navigation HUD is a lifesaver when walking in new cities. Audio is clean, though bone conduction doesn't have huge bass." }
    ]
  },
  {
    id: "luxury-camera",
    name: "CineFrame Retro mirrorless Camera",
    brand: "Vortex",
    category: "Tech",
    originalPrice: 2499.99,
    discountPrice: 2199.99,
    rating: 4.9,
    reviewCount: 52,
    badge: "Pro Choice",
    stockStatus: "Low Stock",
    stockCount: 3,
    sizes: ["Body Only", "24-70mm Lens Kit"],
    colors: [
      { name: "Retro Silver & Leather", hex: "#e5e7eb" },
      { name: "Stealth Black", hex: "#111827" }
    ],
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop&q=80",
    description: "Combining vintage aesthetics with cutting-edge cinematic performance, the CineFrame features a 45MP full-frame backlit sensor, 8K RAW video capability, 5-axis IBIS, and analog dials for ISO, Shutter Speed, and Exposure Compensation.",
    features: [
      "45.2 Megapixel Full-Frame BSI CMOS Sensor",
      "In-Body Image Stabilization (up to 8.5 stops)",
      "Uncropped 8K Video at 30p and 4K at 120p in RAW formats",
      "Hybrid Intelligent Autofocus with animal & vehicle tracking",
      "Classic tactile brass dials and textured leather wraps"
    ],
    specifications: {
      "Sensor Dimensions": "36 x 24 mm",
      "ISO Sensitivity": "Auto, 50 - 102,400",
      "Viewfinder": "9.44 Million-dot OLED EVF",
      "Storage": "Dual slots: 1x CFexpress Type B, 1x SD UHS-II",
      "Connectivity": "HDMI Type A, USB-C 3.2, Wi-Fi 5Ghz, Mic/Headphone inputs"
    },
    reviews: [
      { user: "Rene H.", rating: 5, date: "2026-05-18", comment: "The physical dials feel incredible to click. Colors straight out of the sensor are beautiful. A perfect tool for stills and video." }
    ]
  },
  {
    id: "minimalist-charger",
    name: "Prism MagSafe 3-in-1 Charging Stand",
    brand: "Vortex",
    category: "Tech",
    originalPrice: 159.99,
    discountPrice: 129.99,
    rating: 4.7,
    reviewCount: 190,
    badge: "Sale",
    stockStatus: "In Stock",
    stockCount: 40,
    sizes: ["Standard"],
    colors: [
      { name: "Obsidian Black", hex: "#0f172a" },
      { name: "Alabaster White", hex: "#f8fafc" }
    ],
    image: "https://images.unsplash.com/photo-1622445262465-2481c4574875?w=800&auto=format&fit=crop&q=80",
    description: "Power up all your everyday devices simultaneously. This geometric sculpture is crafted from raw basalt stone and bead-blasted aluminum, charging your iPhone, Apple Watch, and wireless earbuds with safe Qi2 and MagSafe protocols.",
    features: [
      "Certified 15W Qi2 Fast Wireless MagSafe charger",
      "Dedicated floating Apple Watch fast-charging puck",
      "Inductive base plate for wireless headphone charging",
      "Premium heavy basalt stone base to prevent desk slide",
      "Includes a 30W USB-C GaN wall charger and braided cord"
    ],
    specifications: {
      "Input": "9V/3A or 12V/2.5A via USB-C",
      "Output Phone": "15W MagSafe / Qi2",
      "Output Watch": "5W Fast Charge",
      "Output Buds": "5W Qi Base",
      "Base Weight": "820g"
    },
    reviews: [
      { user: "Nate S.", rating: 5, date: "2026-06-10", comment: "Very heavy and solid. The magnets are powerful. Beautiful luxury design element on my nightstand." }
    ]
  },
  {
    id: "lifestyle-coffee",
    name: "Barista Muse Espresso Machine",
    brand: "ErgoLux",
    category: "Furniture",
    originalPrice: 1499.99,
    discountPrice: 1299.99,
    rating: 4.9,
    reviewCount: 38,
    badge: "Luxury Chef",
    stockStatus: "Low Stock",
    stockCount: 2,
    sizes: ["Manual Custom Profile"],
    colors: [
      { name: "Polished Chrome", hex: "#d1d5db" },
      { name: "Matte Slate", hex: "#374151" }
    ],
    image: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=800&auto=format&fit=crop&q=80",
    description: "The ultimate espresso extraction station. Featuring dual PID-controlled copper boilers, a rotary pump for silent commercial-grade extraction pressure, and a mechanical paddle for manual flow profiling.",
    features: [
      "Dual Copper Boilers (Brew & Steam independent)",
      "PID temperature controllers with digital display timer",
      "Rotary pump with direct plumb capability",
      "Manual Flow profiling paddle with grouphead manometer",
      "Insulated cool-touch steam and hot water wands"
    ],
    specifications: {
      "Brew Boiler": "0.75 Liters copper",
      "Steam Boiler": "2.0 Liters copper",
      "Pump Type": "Commercial Rotary Pump",
      "Water Tank": "2.8 Liters (removable)",
      "Voltage / Power": "110-120V / 1600W",
      "Weight": "28 kg"
    },
    reviews: [
      { user: "Gianni M.", rating: 5, date: "2026-06-22", comment: "The temperature stability is flawless. Flow profiling lets me extract sweet light-roast espressos easily. Build quality is built like a tank." }
    ]
  }
];

// Helper functions for reading products data
function getProductById(id) {
  return products.find(p => p.id === id) || null;
}

function getFeaturedProducts(limit = 4) {
  return products.slice(0, limit);
}

function getProductsByCategory(category) {
  return products.filter(p => p.category.toLowerCase() === category.toLowerCase());
}

// Export if in node, otherwise keep in global window
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { products, getProductById, getFeaturedProducts, getProductsByCategory };
}
