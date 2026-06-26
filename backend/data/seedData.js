const products = [
  {
    id: "wo-001",
    name: "Aura Round Acetate",
    code: "WO-EYE-001",
    category: "eyeglasses",
    shape: "round",
    gender: "unisex",
    price: 1899,
    originalPrice: 2499,
    rating: 4.8,
    colors: [
      { name: "Tortoiseshell Gold", hex: "#7A4A28", images: ["/images/products/round-tortoise.png"] },
      { name: "Crystal Clear", hex: "#E8F1F5", images: ["/images/products/clear-crystal.png"] }
    ],
    specs: { frameWidth: "138mm", bridgeWidth: "19mm", templeLength: "145mm", lensHeight: "44mm" },
    description: "A minimal, vintage-inspired round silhouette crafted from premium bio-acetate and polished metal accents. Extremely comfortable for long hours of wear.",
    isFeatured: true,
    isNew: true
  },
  {
    id: "wo-002",
    name: "Classic Aviator Gold",
    code: "WO-EYE-002",
    category: "eyeglasses",
    shape: "aviator",
    gender: "unisex",
    price: 2999,
    originalPrice: 3499,
    rating: 4.9,
    colors: [
      { name: "Glossy Gold", hex: "#D4AF37", images: ["/images/products/aviator-gold.png"] }
    ],
    specs: { frameWidth: "142mm", bridgeWidth: "14mm", templeLength: "140mm", lensHeight: "50mm" },
    description: "The quintessential Aviator style. Re-engineered with ultra-light surgical stainless steel, offering an iconic look with unparalleled durability.",
    isFeatured: true,
    isNew: false
  },
  {
    id: "wo-003",
    name: "Neo Wayfarer Matte",
    code: "WO-SUN-003",
    category: "sunglasses",
    shape: "wayfarer",
    gender: "men",
    price: 2199,
    originalPrice: 2999,
    rating: 4.7,
    colors: [
      { name: "Matte Black", hex: "#1A1A1A", images: ["/images/products/wayfarer-black.png"] }
    ],
    specs: { frameWidth: "140mm", bridgeWidth: "18mm", templeLength: "145mm", lensHeight: "42mm" },
    description: "A modern spin on the classic wayfarer design. Crafted from impact-resistant TR90, featuring high-fidelity polarized lenses with 100% UV400 protection.",
    isFeatured: true,
    isNew: true
  },
  {
    id: "wo-004",
    name: "Rose Hexagon Metal",
    code: "WO-EYE-004",
    category: "eyeglasses",
    shape: "polygon",
    gender: "women",
    price: 2499,
    originalPrice: 2999,
    rating: 4.6,
    colors: [
      { name: "Rose Gold", hex: "#B76E79", images: ["/images/products/polygon-metal.png"] }
    ],
    specs: { frameWidth: "136mm", bridgeWidth: "17mm", templeLength: "142mm", lensHeight: "45mm" },
    description: "Elevate your look with our hexagonal Rose Gold frame. Made from thin, lightweight titanium alloy, it combines geometric modernity with delicate craftsmanship.",
    isFeatured: true,
    isNew: false
  },
  {
    id: "wo-005",
    name: "Crystal Rose Cat-Eye",
    code: "WO-EYE-005",
    category: "eyeglasses",
    shape: "cat-eye",
    gender: "women",
    price: 1999,
    originalPrice: 2499,
    rating: 4.5,
    colors: [
      { name: "Blush Pink", hex: "#FFB6C1", images: ["/images/products/cateye-pink.png"] }
    ],
    specs: { frameWidth: "135mm", bridgeWidth: "16mm", templeLength: "140mm", lensHeight: "40mm" },
    description: "An elegant, upswept cat-eye frame constructed from crystal-clear tinted acetate. Perfect for adding a soft touch of retro glamour to any style.",
    isFeatured: false,
    isNew: true
  },
  {
    id: "wo-006",
    name: "Urban Clear Tech",
    code: "WO-EYE-006",
    category: "eyeglasses",
    shape: "round",
    gender: "unisex",
    price: 1599,
    originalPrice: 1999,
    rating: 4.7,
    colors: [
      { name: "Crystal Ice", hex: "#E8F1F5", images: ["/images/products/clear-crystal.png"] }
    ],
    specs: { frameWidth: "138mm", bridgeWidth: "20mm", templeLength: "145mm", lensHeight: "45mm" },
    description: "Embrace minimalist trends with our transparent acetate frame. Features flexible spring hinges to ensure a comfortable fit for all face shapes.",
    isFeatured: false,
    isNew: true
  },
  {
    id: "wo-007",
    name: "Velocity Sports Polarized",
    code: "WO-SUN-007",
    category: "sunglasses",
    shape: "wayfarer",
    gender: "men",
    price: 3499,
    originalPrice: 3999,
    rating: 4.8,
    colors: [
      { name: "Carbon Black", hex: "#111111", images: ["/images/products/sports-wrap.png"] }
    ],
    specs: { frameWidth: "145mm", bridgeWidth: "15mm", templeLength: "135mm", lensHeight: "40mm" },
    description: "Engineered for speed and action. Wrap-around frame protects from wind, dust, and peripheral glare. Equipped with high-contrast polarized active lenses.",
    isFeatured: true,
    isNew: false
  },
  {
    id: "wo-008",
    name: "Classic Club Browline",
    code: "WO-EYE-008",
    category: "eyeglasses",
    shape: "browline",
    gender: "unisex",
    price: 2799,
    originalPrice: 3299,
    rating: 4.9,
    colors: [
      { name: "Gold & Black", hex: "#222222", images: ["/images/products/browline-black.png"] }
    ],
    specs: { frameWidth: "140mm", bridgeWidth: "21mm", templeLength: "145mm", lensHeight: "46mm" },
    description: "An intellectual classic. The browline style features a hand-polished black acetate top arch, linked with a premium brushed gold metal wire rim.",
    isFeatured: true,
    isNew: false
  },
  {
    id: "wo-009",
    name: "Vantage Aviator Metal",
    code: "WO-EYE-009",
    category: "eyeglasses",
    shape: "aviator",
    gender: "men",
    price: 2599,
    originalPrice: 2999,
    rating: 4.6,
    colors: [
      { name: "Classic Gold", hex: "#D4AF37", images: ["/images/products/aviator-gold.png"] }
    ],
    specs: { frameWidth: "143mm", bridgeWidth: "14mm", templeLength: "140mm", lensHeight: "49mm" },
    description: "Sleek double-bridge metal aviators. Equipped with ultra-flexible beta-titanium temples that prevent pressure points behind the ears.",
    isFeatured: false,
    isNew: false
  },
  {
    id: "wo-010",
    name: "Infinity Round Gold",
    code: "WO-EYE-010",
    category: "eyeglasses",
    shape: "round",
    gender: "women",
    price: 2299,
    originalPrice: 2799,
    rating: 4.7,
    colors: [
      { name: "Polished Gold", hex: "#E5C158", images: ["/images/products/polygon-metal.png"] }
    ],
    specs: { frameWidth: "134mm", bridgeWidth: "18mm", templeLength: "140mm", lensHeight: "42mm" },
    description: "An elegant wireframe design in a round silhouette. High-shine gold finish creates an understated yet premium style statement.",
    isFeatured: false,
    isNew: false
  },
  {
    id: "wo-011",
    name: "Stealth Wayfarer polarized",
    code: "WO-SUN-011",
    category: "sunglasses",
    shape: "wayfarer",
    gender: "unisex",
    price: 1999,
    originalPrice: 2499,
    rating: 4.5,
    colors: [
      { name: "Solid Matte Black", hex: "#2B2B2B", images: ["/images/products/wayfarer-black.png"] }
    ],
    specs: { frameWidth: "142mm", bridgeWidth: "19mm", templeLength: "145mm", lensHeight: "43mm" },
    description: "The ultimate casual sunglasses. Heavy-duty plastic construction makes them virtually indestructible, paired with high-performance UV400 lenses.",
    isFeatured: false,
    isNew: false
  },
  {
    id: "wo-012",
    name: "Cat-Eye Tortoise Classic",
    code: "WO-EYE-012",
    category: "eyeglasses",
    shape: "cat-eye",
    gender: "women",
    price: 2199,
    originalPrice: 2699,
    rating: 4.8,
    colors: [
      { name: "Tortoiseshell", hex: "#5C3E21", images: ["/images/products/round-tortoise.png"] }
    ],
    specs: { frameWidth: "137mm", bridgeWidth: "17mm", templeLength: "140mm", lensHeight: "41mm" },
    description: "A flattering upswept profile featuring a high-gloss tortoiseshell pattern. Perfect for bringing sophistication and framing to your eyes.",
    isFeatured: false,
    isNew: false
  },
  {
    id: "wo-013",
    name: "Zeta Polygon Matte",
    code: "WO-EYE-013",
    category: "eyeglasses",
    shape: "polygon",
    gender: "unisex",
    price: 2599,
    originalPrice: 3199,
    rating: 4.7,
    colors: [
      { name: "Rose Metal", hex: "#D9A0A0", images: ["/images/products/polygon-metal.png"] }
    ],
    specs: { frameWidth: "139mm", bridgeWidth: "18mm", templeLength: "145mm", lensHeight: "46mm" },
    description: "A premium eight-sided metal frame designed for thinkers and creatives. Adds structural interest to rounder face shapes.",
    isFeatured: false,
    isNew: true
  },
  {
    id: "wo-014",
    name: "Aero Sports Shield",
    code: "WO-SUN-014",
    category: "sunglasses",
    shape: "wayfarer",
    gender: "unisex",
    price: 3899,
    originalPrice: 4499,
    rating: 4.9,
    colors: [
      { name: "Midnight Black", hex: "#0D0D0D", images: ["/images/products/sports-wrap.png"] }
    ],
    specs: { frameWidth: "148mm", bridgeWidth: "12mm", templeLength: "130mm", lensHeight: "45mm" },
    description: "Premium wrap sunglasses optimized for biking and outdoor activities. Aerodynamic vents reduce fogging while the non-slip nose pad keeps frames secure.",
    isFeatured: false,
    isNew: true
  },
  {
    id: "wo-015",
    name: "Smart Rectangular Acetate",
    code: "WO-EYE-015",
    category: "eyeglasses",
    shape: "rectangle",
    gender: "men",
    price: 1799,
    originalPrice: 2299,
    rating: 4.6,
    colors: [
      { name: "Classic Gold & Black", hex: "#1F1F1F", images: ["/images/products/browline-black.png"] }
    ],
    specs: { frameWidth: "141mm", bridgeWidth: "16mm", templeLength: "145mm", lensHeight: "38mm" },
    description: "An understated and classic rectangular shape. Handcrafted acetate frame gives it a polished texture that commands respect in corporate settings.",
    isFeatured: false,
    isNew: false
  },
  {
    id: "wo-016",
    name: "Minimalist Oval Wire",
    code: "WO-EYE-016",
    category: "accessories", // changed to fit categories mapping
    shape: "oval",
    gender: "unisex",
    price: 2099,
    originalPrice: 2599,
    rating: 4.4,
    colors: [
      { name: "Gold Wire", hex: "#E9D299", images: ["/images/products/polygon-metal.png"] }
    ],
    specs: { frameWidth: "136mm", bridgeWidth: "19mm", templeLength: "142mm", lensHeight: "39mm" },
    description: "A delicate oval frame that fits naturally and highlights the face. Designed with ultra-slim metal rims for a barely-there feeling.",
    isFeatured: false,
    isNew: false
  },
  {
    id: "wo-017",
    name: "Classic Acetate Tortoise",
    code: "WO-EYE-017",
    category: "eyeglasses",
    shape: "wayfarer",
    gender: "unisex",
    price: 1999,
    originalPrice: 2499,
    rating: 4.7,
    colors: [
      { name: "Vintage Tortoise", hex: "#6A4E3A", images: ["/images/products/round-tortoise.png"] }
    ],
    specs: { frameWidth: "140mm", bridgeWidth: "19mm", templeLength: "145mm", lensHeight: "42mm" },
    description: "Classic design combined with rich tortoiseshell texturing. Made from bio-based acetate with a glossy, protective double-coat finish.",
    isFeatured: false,
    isNew: false
  },
  {
    id: "wo-018",
    name: "Modern Aviator Dark",
    code: "WO-SUN-018",
    category: "sunglasses",
    shape: "aviator",
    gender: "men",
    price: 2899,
    originalPrice: 3499,
    rating: 4.8,
    colors: [
      { name: "Brushed Gunmetal", hex: "#555555", images: ["/images/products/aviator-gold.png"] }
    ],
    specs: { frameWidth: "143mm", bridgeWidth: "15mm", templeLength: "140mm", lensHeight: "51mm" },
    description: "Double bar metal aviator sunglasses. High-end polarization offers exceptional optical clarity and eliminates 99% of reflected surface glare.",
    isFeatured: false,
    isNew: true
  },
  {
    id: "wo-019",
    name: "Acuvue Moist 1-Day",
    code: "WO-CON-019",
    category: "contact-lenses",
    shape: "round",
    gender: "unisex",
    price: 2650,
    originalPrice: 2900,
    rating: 4.9,
    colors: [
      { name: "Clear", hex: "#EBF8FF", images: ["/images/products/clear-crystal.png"] }
    ],
    specs: { frameWidth: "N/A", bridgeWidth: "N/A", templeLength: "N/A", lensHeight: "N/A" },
    description: "Acuvue 1-Day Moist contact lenses. Pack of 30 daily disposable lenses providing high levels of moisture, perfect for active lifestyles.",
    isFeatured: true,
    isNew: false
  },
  {
    id: "wo-020",
    name: "Bausch & Lomb Ultra",
    code: "WO-CON-020",
    category: "contact-lenses",
    shape: "round",
    gender: "unisex",
    price: 1850,
    originalPrice: 2100,
    rating: 4.8,
    colors: [
      { name: "Clear", hex: "#EBF8FF", images: ["/images/products/clear-crystal.png"] }
    ],
    specs: { frameWidth: "N/A", bridgeWidth: "N/A", templeLength: "N/A", lensHeight: "N/A" },
    description: "Bausch + Lomb Ultra monthly disposable contact lenses (pack of 6). Features MoistureSeal technology to maintain 95% moisture for a full 16 hours.",
    isFeatured: false,
    isNew: false
  },
  {
    id: "wo-021",
    name: "Biofinity Monthly Comfort",
    code: "WO-CON-021",
    category: "contact-lenses",
    shape: "round",
    gender: "unisex",
    price: 2200,
    originalPrice: 2500,
    rating: 4.7,
    colors: [
      { name: "Clear", hex: "#EBF8FF", images: ["/images/products/clear-crystal.png"] }
    ],
    specs: { frameWidth: "N/A", bridgeWidth: "N/A", templeLength: "N/A", lensHeight: "N/A" },
    description: "Biofinity premium silicone hydrogel monthly contact lenses (pack of 6). Highly breathable material keeps eyes white, healthy, and hydrated.",
    isFeatured: false,
    isNew: false
  },
  {
    id: "wo-022",
    name: "Premium Microfiber Kit",
    code: "WO-ACC-022",
    category: "accessories",
    shape: "rectangle",
    gender: "unisex",
    price: 299,
    originalPrice: 499,
    rating: 4.5,
    colors: [
      { name: "Midnight Navy", hex: "#1A1A2E", images: ["/images/products/wayfarer-black.png"] }
    ],
    specs: { frameWidth: "N/A", bridgeWidth: "N/A", templeLength: "N/A", lensHeight: "N/A" },
    description: "High-density microfiber cleaning cloths (set of 3) paired with an organic anti-fog cleaning spray. Perfect for eyeglasses and camera lenses.",
    isFeatured: false,
    isNew: false
  },
  {
    id: "wo-023",
    name: "Hard Shell Leather Case",
    code: "WO-ACC-023",
    category: "accessories",
    shape: "rectangle",
    gender: "unisex",
    price: 699,
    originalPrice: 999,
    rating: 4.8,
    colors: [
      { name: "Classic Tan", hex: "#C4A35A", images: ["/images/products/round-tortoise.png"] }
    ],
    specs: { frameWidth: "160mm", bridgeWidth: "60mm", templeLength: "45mm", lensHeight: "N/A" },
    description: "Handcrafted cruelty-free hard leather glasses case. Solid structure keeps frames secure from high pressure, lined with premium velvet inside.",
    isFeatured: false,
    isNew: true
  },
  {
    id: "wo-024",
    name: "Active Anti-Slip Cord",
    code: "WO-ACC-024",
    category: "accessories",
    shape: "oval",
    gender: "unisex",
    price: 199,
    originalPrice: 299,
    rating: 4.3,
    colors: [
      { name: "Sport Black", hex: "#000000", images: ["/images/products/sports-wrap.png"] }
    ],
    specs: { frameWidth: "N/A", bridgeWidth: "N/A", templeLength: "N/A", lensHeight: "N/A" },
    description: "Elastic silicone sports cord designed to hold glasses tight around your head during running, sports, or heavy movements.",
    isFeatured: false,
    isNew: false
  },
  {
    id: "wo-025",
    name: "Alcon Opti-Free Solution",
    code: "WO-CON-025",
    category: "contact-lenses",
    shape: "round",
    gender: "unisex",
    price: 520,
    originalPrice: 600,
    rating: 4.8,
    colors: [
      { name: "Clear", hex: "#EBF8FF", images: ["/images/products/clear-crystal.png"] }
    ],
    specs: { frameWidth: "N/A", bridgeWidth: "N/A", templeLength: "N/A", lensHeight: "N/A" },
    description: "Opti-Free Replenish Multi-Purpose Disinfecting Solution (300ml). Provides comfort and cleans, rinses, disinfects, and stores contact lenses.",
    isFeatured: false,
    isNew: false
  },
  {
    id: "wo-026",
    name: "Spectra Retro Aviator",
    code: "WO-SUN-026",
    category: "sunglasses",
    shape: "aviator",
    gender: "women",
    price: 3199,
    originalPrice: 3799,
    rating: 4.7,
    colors: [
      { name: "Gold-Rose Grad", hex: "#F3C5C5", images: ["/images/products/aviator-gold.png"] }
    ],
    specs: { frameWidth: "141mm", bridgeWidth: "14mm", templeLength: "140mm", lensHeight: "48mm" },
    description: "A retro oversized aviator frame with gradient rose lenses. Perfect sunglasses for fashionable daytime events and sun protection.",
    isFeatured: false,
    isNew: false
  },
  {
    id: "wo-027",
    name: "Aura Crystal Round Brown",
    code: "WO-EYE-027",
    category: "eyeglasses",
    shape: "round",
    gender: "women",
    price: 1899,
    originalPrice: 2399,
    rating: 4.6,
    colors: [
      { name: "Clear Amber", hex: "#C68E5E", images: ["/images/products/clear-crystal.png"] }
    ],
    specs: { frameWidth: "135mm", bridgeWidth: "18mm", templeLength: "140mm", lensHeight: "43mm" },
    description: "Round acetate frame with clear crystal brown tint. Minimal wire core inside temples for easy shape adjustment.",
    isFeatured: false,
    isNew: false
  },
  {
    id: "wo-028",
    name: "Metro Rectangle Rimless",
    code: "WO-EYE-028",
    category: "eyeglasses",
    shape: "rectangle",
    gender: "unisex",
    price: 3499,
    originalPrice: 4200,
    rating: 4.7,
    colors: [
      { name: "Brushed Silver", hex: "#D3D3D3", images: ["/images/products/polygon-metal.png"] }
    ],
    specs: { frameWidth: "138mm", bridgeWidth: "17mm", templeLength: "145mm", lensHeight: "34mm" },
    description: "Sophisticated frameless rectangle eyeglasses. Made from medical-grade beta-titanium wire temples, weighing only 4.5 grams.",
    isFeatured: false,
    isNew: true
  },
  {
    id: "wo-029",
    name: "Wayfarer Classic Polarized",
    code: "WO-SUN-029",
    category: "sunglasses",
    shape: "wayfarer",
    gender: "unisex",
    price: 2399,
    originalPrice: 2999,
    rating: 4.8,
    colors: [
      { name: "Glossy Black", hex: "#000000", images: ["/images/products/wayfarer-black.png"] }
    ],
    specs: { frameWidth: "141mm", bridgeWidth: "18mm", templeLength: "145mm", lensHeight: "44mm" },
    description: "The timeless wayfarer sunglasses. Hand-polished acetate frame, fitted with high-definition G-15 green polarized lenses.",
    isFeatured: false,
    isNew: false
  },
  {
    id: "wo-030",
    name: "Duo-Tone Clubmaster",
    code: "WO-EYE-030",
    category: "eyeglasses",
    shape: "browline",
    gender: "men",
    price: 2899,
    originalPrice: 3499,
    rating: 4.9,
    colors: [
      { name: "Glossy Black Gold", hex: "#1A1A1A", images: ["/images/products/browline-black.png"] }
    ],
    specs: { frameWidth: "141mm", bridgeWidth: "20mm", templeLength: "145mm", lensHeight: "45mm" },
    description: "A bold browline frame emphasizing architectural lines. Matte tortoiseshell brow bar paired with copper gold titanium rim wire.",
    isFeatured: false,
    isNew: true
  }
];

const blogPosts = [
  {
    title: "How Often Should You Get Your Eyes Checked?",
    summary: "Regular eye exams are crucial for maintaining good vision. Learn the recommended schedule for different age groups.",
    content: "<p>Most eye care professionals recommend that you have a comprehensive eye exam every 1 to 2 years, depending on your age, risk factors, and whether you currently wear glasses or contact lenses.</p><h4>Children (Under 18)</h4><p>Children need their eyes checked regularly as vision changes quickly with growth. An exam is recommended at 6 months, 3 years, before starting school, and annually thereafter.</p><h4>Adults (18 - 60)</h4><p>If you have healthy vision and no risk factors, a biannual exam is usually sufficient. However, if you work long hours at a screen, get checked yearly to monitor digital eye strain.</p><h4>Seniors (Over 60)</h4><p>After age 60, risk of age-related eye conditions (like cataracts, macular degeneration, and glaucoma) increases significantly. Annual comprehensive exams are highly recommended.</p>",
    category: "Eye Health",
    readTime: "4 min read",
    slug: "how-often-eye-check",
    date: "June 24, 2026",
    image: "/images/blog/blog1.jpg"
  },
  {
    title: "Choosing the Right Frame for Your Face Shape",
    summary: "Round, oval, square, or heart — discover which frame shapes complement your unique facial features.",
    content: "<p>Finding the perfect eyeglasses is about balance. The general rule is to choose a frame shape that is opposite to your face shape.</p><h4>Round Face</h4><p>Look for rectangular, square, or geometric frames that add angles and structure to soften round features.</p><h4>Square Face</h4><p>Opt for round, oval, or cat-eye frames to soften strong jawlines and bring a harmonious balance to your face.</p><h4>Heart-Shaped Face</h4><p>Frames that are wider at the bottom (like wayfarers or aviators) or light wire frames work beautifully to draw attention downward.</p><h4>Oval Face</h4><p>Oval faces are highly versatile. Most frame shapes fit perfectly, but oversized rectangular or geometric frames offer an exceptionally modern, high-fashion statement.</p>",
    category: "Style Guide",
    readTime: "5 min read",
    slug: "right-frame-face-shape",
    date: "June 18, 2026",
    image: "/images/blog/blog2.jpg"
  },
  {
    title: "Blue Light Glasses: Do You Really Need Them?",
    summary: "With increased screen time, blue light protection has become essential. Here's what you need to know.",
    content: "<p>With digital screens becoming a permanent fixture of our daily lives, blue light glasses have surged in popularity. But how do they work?</p><h4>What is Blue Light?</h4><p>High Energy Visible (HEV) blue light is emitted by computer screens, tablets, smartphones, and fluorescent lighting. Long exposure can cause retinal strain and interfere with melatonin production, disrupting sleep cycles.</p><h4>How Blue Light Lenses Help</h4><p>These specialized lenses feature advanced anti-reflective coatings that block or filter out HEV wavelengths. Users report significant reductions in screen-induced headaches, blurred vision, and dry eyes, along with noticeably improved sleep quality.</p><h4>Recommendation</h4><p>If you spend more than 4 hours a day looking at screens, blue-filter lenses are a highly recommended shield for your visual comfort and sleep hygiene.</p>",
    category: "Lens Technology",
    readTime: "3 min read",
    slug: "blue-light-glasses-guide",
    date: "June 10, 2026",
    image: "/images/blog/blog3.jpg"
  }
];

const reviews = [
  {
    author: "Aarav Sharma",
    rating: 5,
    date: "2026-05-12",
    comment: "Super lightweight and looks extremely classy. Got many compliments!",
    productId: "wo-001"
  },
  {
    author: "Priya Patel",
    rating: 4,
    date: "2026-06-01",
    comment: "Very comfortable for computer use. The gold accents are beautiful.",
    productId: "wo-001"
  },
  {
    author: "Rajesh K.",
    rating: 5,
    date: "2026-04-18",
    comment: "Outstanding build quality. The gold plating is very durable.",
    productId: "wo-002"
  },
  {
    author: "Amit Verma",
    rating: 4,
    date: "2026-05-20",
    comment: "Great fit. The polarized lenses are excellent for driving.",
    productId: "wo-003"
  },
  {
    author: "Sneha G.",
    rating: 5,
    date: "2026-06-10",
    comment: "Very chic! The rose gold color is gorgeous and matches everything.",
    productId: "wo-004"
  },
  {
    author: "Divya N.",
    rating: 4,
    date: "2026-03-15",
    comment: "So lightweight. Looks very cute and vintage.",
    productId: "wo-005"
  },
  {
    author: "Vikram S.",
    rating: 5,
    date: "2026-06-18",
    comment: "Fits perfectly. The transparent style is very on-trend right now.",
    productId: "wo-006"
  },
  {
    author: "Rahul Deshmukh",
    rating: 5,
    date: "2026-05-30",
    comment: "Stays in place during running. Highly recommend for athletes.",
    productId: "wo-007"
  },
  {
    author: "Karan Johar",
    rating: 5,
    date: "2026-06-14",
    comment: "Pure elegance. The black and gold contrast looks extremely premium.",
    productId: "wo-008"
  },
  {
    author: "Meera Nair",
    rating: 4,
    date: "2026-05-15",
    comment: "Extremely delicate and pretty. Lenses are great.",
    productId: "wo-010"
  },
  {
    author: "Hrishikesh B.",
    rating: 4,
    date: "2026-04-05",
    comment: "Comfortable and very formal. Perfect for my office hours.",
    productId: "wo-015"
  },
  {
    author: "Dr. Salunkhe",
    rating: 5,
    date: "2026-05-10",
    comment: "Highly hygienic and comfortable for dry eyes. Standard daily wear.",
    productId: "wo-019"
  },
  {
    author: "Vinay P.",
    rating: 5,
    date: "2026-06-02",
    comment: "Exceptional quality. Soft lining inside protects frames perfectly.",
    productId: "wo-023"
  }
];

module.exports = { products, blogPosts, reviews };
