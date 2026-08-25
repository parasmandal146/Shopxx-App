// Real Indian market prices (₹) 2025 — sourced from Amazon.in / Flipkart / brand sites
let _id = 500;
const mk = (title, brand, category, price, discount, rating, stock, desc, tags, img,
  warranty = "1 Year Manufacturer Warranty",
  returnP  = "30-Day Easy Returns",
  shipping = "Ships in 2-3 Business Days"
) => ({
  id: _id++, title, brand, description: desc, category,
  price, discountPercentage: discount, rating, stock,
  thumbnail: img, images: [img],
  availabilityStatus: stock > 0 ? "In Stock" : "Out of Stock",
  shippingInformation: shipping, returnPolicy: returnP, warrantyInformation: warranty,
  minimumOrderQuantity: 1, tags, sku: `SKU-${_id}`,
  weight: +(Math.random() * 3 + 0.2).toFixed(1),
  dimensions: { width: 20, height: 15, depth: 10 },
  reviews: [
    { rating: 5, comment: "Excellent product!", date: "2024-10-15", reviewerName: "Rahul S.", reviewerEmail: "r@ex.com" },
    { rating: 4, comment: "Good quality, fast delivery.", date: "2024-11-20", reviewerName: "Priya M.", reviewerEmail: "p@ex.com" },
    { rating: 5, comment: "Worth every rupee!", date: "2025-01-08", reviewerName: "Arjun K.", reviewerEmail: "a@ex.com" },
  ],
  meta: { createdAt: "2024-01-01", updatedAt: "2025-06-01", barcode: `${_id}000000` },
});

const PIC = (s, w = 400, h = 300) => `https://picsum.photos/seed/${s}/${w}/${h}`;

export const MOCK_PRODUCTS = [
  // TOYS — real Amazon.in prices
  mk("LEGO Classic Large Brick Box 790pcs","LEGO","toys",6499,23,4.8,80,"790 LEGO bricks in 33 classic colours. Age 4+.",["lego","kids","creative"],PIC("lego1")),
  mk("Hot Wheels 20-Car Gift Pack","Mattel","toys",1399,0,4.6,120,"20 die-cast Hot Wheels cars. Perfect gift. Age 3+.",["hotwheels","cars","kids"],PIC("hw1")),
  mk("Barbie Dreamhouse 3-Storey Playset","Mattel","toys",14999,0,4.7,30,"3-storey dollhouse with 70+ accessories. Age 3+.",["barbie","dollhouse","girls"],PIC("barbie1")),
  mk("Remote Control Monster Truck 1:12","Maisto","toys",1499,0,4.5,60,"Full-function RC truck, 2.4GHz, 40m range.",["rc","truck","boys"],PIC("rctruck")),
  mk("Nerf N-Strike Elite Disruptor","Nerf","toys",1299,0,4.6,75,"6-dart drum, fires up to 27m. Includes 12 darts. Age 8+.",["nerf","blaster","outdoor"],PIC("nerf1")),
  mk("Play-Doh Fun Factory Deluxe Set","Play-Doh","toys",849,0,4.4,100,"Fun Factory + 10 colours. Non-toxic.",["playdoh","clay","creative"],PIC("playdoh")),
  mk("Monopoly Classic Board Game","Hasbro","toys",899,0,4.7,90,"The world's most popular property trading game. 2-8 players.",["monopoly","boardgame","family"],PIC("monopoly")),
  mk("Rubik's Cube 3×3 Original","Rubik's","toys",349,0,4.8,200,"The original 3×3 speed cube. Officially licensed.",["rubiks","puzzle","brain"],PIC("rubiks")),
  mk("Funskool Jenga Classic","Funskool","toys",749,0,4.5,110,"54 hardwood blocks. Stack them, pull them!",["jenga","blocks","family"],PIC("jenga")),
  mk("Crayola 64 Crayon Tin","Crayola","toys",899,0,4.8,150,"64 colours in a collector tin. Built-in sharpener.",["crayola","art","kids"],PIC("crayola")),
  mk("Thomas & Friends Wooden Railway Set","Thomas","toys",2499,0,4.6,40,"20-piece wooden track & train set.",["thomas","train","kids"],PIC("thomas")),
  mk("Fisher-Price Rainforest Baby Gym Mat","Fisher-Price","toys",2299,0,4.7,55,"3-in-1 activity centre with hanging toys.",["baby","gym","infant"],PIC("babygym")),
  mk("Premium Wooden Chess Set 14 inch","Staunton","toys",1199,0,4.9,70,"Handcrafted sheesham wood pieces, folding board.",["chess","strategy","adults"],PIC("chess1")),
  mk("Scrabble Original Board Game","Hasbro","toys",1099,0,4.6,85,"100 letter tiles. 2-4 players. Age 10+.",["scrabble","wordgame","family"],PIC("scrabble")),
  mk("Syma X20 Mini Pocket Drone","Syma","toys",4999,0,4.4,35,"720P HD camera, altitude hold, 10 min flight.",["drone","quadcopter","rc"],PIC("drone1")),

  // SMARTPHONES — official India launch prices
  mk("Apple iPhone 15 Pro 256GB Natural Titanium","Apple","smartphones",134900,0,4.9,30,"A17 Pro chip, 48MP camera, titanium frame, iOS 18.",["iphone","apple","5g"],PIC("iphone15")),
  mk("Apple iPhone 14 128GB Midnight","Apple","smartphones",79900,12,4.8,50,"A15 Bionic, Super Retina XDR, Emergency SOS.",["iphone","apple","ios"],PIC("iphone14")),
  mk("Apple iPhone 13 128GB Blue","Apple","smartphones",59900,8,4.7,80,"A15 Bionic, Cinematic mode, all-day battery, 5G.",["iphone","apple","ios"],PIC("iphone13")),
  mk("Samsung Galaxy S24 Ultra 256GB Titanium","Samsung","smartphones",129999,0,4.8,40,"200MP camera, built-in S Pen, Galaxy AI, IP68.",["samsung","android","5g"],PIC("s24u")),
  mk("OnePlus 12R 16GB+256GB Iron Gray","OnePlus","smartphones",39999,0,4.7,60,"Snapdragon 8 Gen 2, 100W SUPERVOOC, 5500mAh.",["oneplus","android","5g"],PIC("op12r")),
  mk("Nothing Phone (2) 256GB Dark Grey","Nothing","smartphones",44999,0,4.6,45,"Glyph Interface 2.0, Snapdragon 8+ Gen 1, 45W charge.",["nothing","glyph","5g"],PIC("nothing2")),
  mk("Google Pixel 8 Pro 128GB Obsidian","Google","smartphones",106999,0,4.7,25,"Tensor G3, triple camera, 7-year OS updates.",["google","pixel","android"],PIC("pixel8")),
  mk("Motorola Edge 50 Fusion 8GB+256GB","Motorola","smartphones",22999,0,4.5,70,"Snapdragon 7s Gen 2, 68W TurboPower, 50MP OIS.",["motorola","android","5g"],PIC("moto50")),
  mk("Redmi Note 13 Pro+ 5G 256GB","Xiaomi","smartphones",31999,0,4.6,100,"200MP OIS camera, 120W HyperCharge, Dimensity 7200.",["redmi","xiaomi","5g"],PIC("redminote13")),
  mk("Vivo V29 Pro 256GB","Vivo","smartphones",35999,0,4.5,80,"50MP Aura Portrait, 80W FlashCharge, Snapdragon 778G.",["vivo","camera","5g"],PIC("vivov29")),

  // SEEDS & GRAINS
  mk("India Gate Classic Basmati Rice 5kg","India Gate","seeds-grains",549,0,4.8,300,"Extra long grain, aged 2 years, naturally fragrant.",["rice","basmati","organic"],PIC("rice1")),
  mk("Tata Sampann Toor Dal 2kg","Tata","seeds-grains",220,0,4.6,500,"Unpolished toor dal, high protein, naturally rich.",["dal","lentils","protein"],PIC("dal1")),
  mk("Orgabite Organic Chia Seeds 500g","Orgabite","seeds-grains",349,0,4.7,200,"Raw organic, rich in Omega-3 & fibre.",["chia","seeds","superfoods"],PIC("chia1")),
  mk("Aashirvaad Select Atta 10kg","Aashirvaad","seeds-grains",475,0,4.7,400,"MP whole wheat chakki atta, soft rotis.",["wheat","atta","roti"],PIC("atta1")),
  mk("Quaker Oats Rolled 1kg","Quaker","seeds-grains",225,0,4.8,320,"100% whole grain rolled oats, heart healthy.",["oats","breakfast","healthy"],PIC("oats1")),
  mk("24 Mantra Organic Moong Dal 1kg","24 Mantra","seeds-grains",175,0,4.5,280,"Certified organic, no pesticides.",["moong","dal","organic"],PIC("moong1")),
  mk("Rostaa Roasted Pumpkin Seeds 200g","Rostaa","seeds-grains",199,0,4.6,150,"Lightly roasted, no added salt, rich in zinc.",["pumpkin","seeds","zinc"],PIC("pumpkin1")),
  mk("True Elements White Quinoa 500g","True Elements","seeds-grains",375,0,4.7,120,"Gluten-free complete protein, 9 amino acids.",["quinoa","superfood","protein"],PIC("quinoa1")),
  mk("Happilo Sunflower Seeds 250g","Happilo","seeds-grains",149,0,4.5,180,"Lightly salted, perfect snack, rich in Vitamin E.",["sunflower","seeds","snack"],PIC("sunflower1")),
  mk("Fortune Kachi Ghani Mustard Oil 5L","Fortune","seeds-grains",699,0,4.7,200,"Cold-pressed, natural flavour, FSSAI certified.",["mustard","oil","cooking"],PIC("mustardoil")),

  // HOME ESSENTIALS / UTENSILS
  mk("Prestige Svachh Pressure Cooker 5L","Prestige","home-essentials",1895,0,4.8,100,"Inner lid, ISI marked, 5-year warranty, induction safe.",["cooker","prestige","kitchen"],PIC("cooker1")),
  mk("Hawkins Contura Pressure Cooker 3L","Hawkins","home-essentials",2195,0,4.9,80,"Hard-anodised, induction-compatible.",["hawkins","cooker","induction"],PIC("cooker2")),
  mk("Milton Thermosteel Flask 1L","Milton","home-essentials",699,0,4.7,200,"Stainless steel, hot 24hr / cold 48hr.",["milton","flask","thermos"],PIC("flask1")),
  mk("Borosil Glass Casserole 1.5L","Borosil","home-essentials",945,0,4.8,75,"Oven, microwave & dishwasher safe.",["borosil","glass","casserole"],PIC("casserole1")),
  mk("Pigeon Non-Stick Dosa Tawa 30cm","Pigeon","home-essentials",649,0,4.6,150,"Hard-anodised, induction compatible.",["tawa","nonstick","pigeon"],PIC("tawa1")),
  mk("Wonderchef Granite Kadai 3L with Lid","Wonderchef","home-essentials",1395,0,4.7,60,"Granite non-stick coating, tempered glass lid.",["kadai","nonstick","wonderchef"],PIC("kadai1")),
  mk("Tupperware Modular Mates Set of 4","Tupperware","home-essentials",1699,0,4.7,90,"Airtight, BPA-free pantry containers.",["tupperware","containers","pantry"],PIC("container1")),
  mk("Lock&Lock Airtight Container Set 6pcs","Lock&Lock","home-essentials",1199,0,4.6,120,"Leak-proof, freezer & microwave safe.",["locklock","airtight","storage"],PIC("container2")),
  mk("Bajaj Platini PX77 Juicer Mixer 750W","Bajaj","home-essentials",2799,0,4.6,55,"3 jars, 5-speed, 2-year warranty.",["mixer","grinder","juicer"],PIC("mixer1")),
  mk("Vinod Stainless Steel Dinner Set 50pcs","Vinod","home-essentials",3895,0,4.7,40,"Premium SS plates, bowls, glasses & spoons.",["dinnerset","steel","crockery"],PIC("dinnerset1")),
  mk("Signoraware Steel Tiffin 3-Tier","Signoraware","home-essentials",595,0,4.6,180,"Leak-proof, BPA-free, dishwasher safe.",["lunchbox","tiffin","steel"],PIC("lunchbox1")),
  mk("Cello Checkers Airtight Jar Set of 4","Cello","home-essentials",749,0,4.5,160,"BPA-free transparent PET jars.",["cello","jars","storage"],PIC("jars1")),

  // FOOTWEAR — official brand prices
  mk("Nike Air Max 270 Men's Shoes","Nike","footwear",11495,0,4.8,60,"Max Air unit heel, breathable mesh upper. MRP ₹11,495.",["nike","airmax","running"],PIC("nikeam270")),
  mk("Nike Revolution 6 Next Nature Men's","Nike","footwear",4495,0,4.6,80,"Lightweight foam, everyday trainer. MRP ₹4,495.",["nike","running","men"],PIC("nikerev6")),
  mk("Adidas Ultraboost Light 22 Men's","Adidas","footwear",19999,0,4.9,40,"Light BOOST midsole, Primeknit upper. MRP ₹19,999.",["adidas","ultraboost","running"],PIC("adidas_ub22")),
  mk("Adidas Stan Smith Sneakers White","Adidas","footwear",7999,0,4.8,70,"Iconic leather court sneakers. MRP ₹7,999.",["adidas","stansmith","classic"],PIC("stansmith")),
  mk("Puma RS-X Reinvention Sneakers","Puma","footwear",6999,0,4.7,55,"Retro running design, thick chunky sole. MRP ₹6,999.",["puma","rsx","sneakers"],PIC("pumarsx")),
  mk("Puma Smash v2 Leather Sneakers","Puma","footwear",4499,0,4.6,90,"Vulcanised sole, full-grain leather. MRP ₹4,499.",["puma","smash","casual"],PIC("pumasmash")),
  mk("Bata Weinbrenner Casual Shoes","Bata","footwear",3299,0,4.5,110,"Genuine leather, cushioned insole. MRP ₹3,299.",["bata","casual","leather"],PIC("bata1")),
  mk("Crocs Classic Clog Unisex","Crocs","footwear",3995,0,4.7,130,"Lightweight Croslite, odour-resistant. MRP ₹3,995.",["crocs","clog","casual"],PIC("crocs1")),
  mk("Puma Leadcat 2.0 Slippers","Puma","footwear",1799,0,4.5,200,"Soft foam insole, adjustable strap. MRP ₹1,799.",["puma","slippers","home"],PIC("pumaslip")),
  mk("Adidas Adilette Comfort Slides","Adidas","footwear",2999,0,4.6,180,"Cloudfoam cushioning, iconic 3 stripes. MRP ₹2,999.",["adidas","slides","slippers"],PIC("adilette")),
  mk("Nike Benassi JDI Slides","Nike","footwear",2895,0,4.7,160,"Single-strap foam slider, Swoosh logo. MRP ₹2,895.",["nike","slides","benassi"],PIC("nikeslides")),
  mk("Woodland Waterproof Trekking Shoes","Woodland","footwear",5995,0,4.7,45,"Full-grain leather, GK sole, waterproof. MRP ₹5,995.",["woodland","trekking","outdoor"],PIC("woodland1")),
  mk("Red Tape Men's Formal Leather Shoes","Red Tape","footwear",3499,0,4.5,75,"Genuine leather, memory foam insole. MRP ₹3,499.",["redtape","formal","leather"],PIC("redtape1")),
  mk("Kito Women's EVA Flat Slipper","Kito","footwear",449,0,4.4,400,"Soft EVA, anti-skid sole, waterproof. MRP ₹449.",["kito","slippers","women"],PIC("kito1")),
  mk("Relaxo Hawai Flip Flops","Relaxo","footwear",199,0,4.3,600,"Classic flip-flop, everyday wear. MRP ₹199.",["relaxo","hawai","budget"],PIC("relaxo1")),
  mk("Sparx Men's Running Shoes SM-787","Sparx","footwear",1699,0,4.4,150,"EVA midsole, mesh upper, anti-skid. MRP ₹1,699.",["sparx","running","budget"],PIC("sparx1")),

  // ELECTRONICS
  mk("boAt Airdopes 141 TWS Earbuds","boAt","electronics",1299,49,4.5,200,"42H battery, IPX4, ASAP Charge. MRP ₹2,549.",["boat","earbuds","tws"],PIC("boat141")),
  mk("Sony WH-1000XM5 Headphones","Sony","electronics",26990,10,4.9,30,"Industry-leading ANC, 30H battery, multipoint. MRP ₹29,990.",["sony","headphones","anc"],PIC("sonyxm5")),
  mk("JBL Charge 5 Bluetooth Speaker","JBL","electronics",14999,0,4.8,50,"20H battery, IP67, Powerbank function. MRP ₹14,999.",["jbl","speaker","bluetooth"],PIC("jblcharge5")),
  mk("Realme Buds Air 5 Pro TWS","Realme","electronics",3999,0,4.5,120,"50dB ANC, 38H total battery. MRP ₹3,999.",["realme","buds","tws"],PIC("realmbuds")),
  mk("Xiaomi Smart Band 8 Active","Xiaomi","electronics",1999,0,4.5,180,"1.47\" TFT, SpO2, 16-day battery. MRP ₹1,999.",["xiaomi","smartband","fitness"],PIC("miband8")),
  mk("Noise ColorFit Pro 4 Max Smartwatch","Noise","electronics",3999,50,4.4,130,"1.72\" AMOLED, BT calling, 7-day battery. MRP ₹7,999.",["noise","smartwatch","fitness"],PIC("noisewatch")),
  mk("Anker 65W GaN Prime Charger","Anker","electronics",2999,0,4.8,90,"2 USB-C + 1 USB-A, 65W total, foldable. MRP ₹2,999.",["anker","charger","gan"],PIC("ankercharger")),
  mk("Logitech MX Keys Mini Keyboard","Logitech","electronics",7495,0,4.7,45,"Wireless, backlit, multi-device, USB-C. MRP ₹7,495.",["logitech","keyboard","wireless"],PIC("logimxkeys")),
  mk("Lenovo IdeaPad Slim 3 AMD Ryzen 5","Lenovo","electronics",42990,0,4.6,25,"Ryzen 5 7520U, 8GB RAM, 512GB SSD, 15.6\" FHD. MRP ₹42,990.",["lenovo","laptop","amd"],PIC("lenovo_s3")),

  // SPORTS & FITNESS
  mk("Boldfit PRO Yoga Mat 6mm Anti-Slip","Boldfit","sports-accessories",999,50,4.6,200,"TPE material, anti-slip, carrying strap. MRP ₹1,999.",["yoga","mat","fitness"],PIC("yogamat1")),
  mk("Nivia Storm Football Size 5","Nivia","sports-accessories",699,0,4.5,150,"PVC material, hand-stitched, 32 panels. MRP ₹699.",["football","nivia","outdoor"],PIC("football1")),
  mk("Cosco Dribble Basketball Size 7","Cosco","sports-accessories",899,0,4.4,100,"Rubber, indoor/outdoor use. MRP ₹899.",["basketball","cosco","sports"],PIC("basketball1")),
  mk("Yonex GR 303 Combo Badminton Set","Yonex","sports-accessories",1299,0,4.7,120,"2 aluminium rackets + 3 shuttlecocks. MRP ₹1,299.",["badminton","yonex","racket"],PIC("badminton1")),
  mk("Kore PVC 20kg Dumbbell Set","Kore","sports-accessories",2499,0,4.5,60,"PVC plates, solid rod, ergonomic grip. MRP ₹2,499.",["dumbbell","gym","fitness"],PIC("dumbbell1")),
  mk("Strauss Speed Skipping Rope","Strauss","sports-accessories",399,0,4.4,300,"Ball-bearing handle, adjustable cable. MRP ₹399.",["skipping","cardio","fitness"],PIC("skiprope1")),

  // FASHION
  mk("Levi's 511 Slim Fit Jeans","Levi's","mens-shirts",3999,0,4.8,80,"Stretch denim, slim through hip & thigh. MRP ₹3,999.",["levis","jeans","slim"],PIC("levis511")),
  mk("Peter England Men's Formal Shirt","Peter England","mens-shirts",1399,0,4.6,120,"Cotton-blend, easy-iron, regular fit. MRP ₹1,399.",["formal","shirt","office"],PIC("peformal")),
  mk("Roadster Men's Casual T-Shirt","Roadster","mens-shirts",699,0,4.4,200,"100% cotton, round neck, regular fit. MRP ₹699.",["roadster","casual","tshirt"],PIC("roadster1")),
  mk("Allen Solly Men's Slim Chinos","Allen Solly","mens-shirts",2299,0,4.6,90,"Stretch cotton, slim fit, wrinkle-resistant. MRP ₹2,299.",["allensolly","chinos","formal"],PIC("allensolly1")),
  mk("Nike Dri-FIT Training T-Shirt Men's","Nike","mens-shirts",2495,0,4.7,150,"Moisture-wicking Dri-FIT fabric. MRP ₹2,495.",["nike","dryfit","gym"],PIC("niketshirt")),

  // BOOKS & STATIONERY
  mk("Atomic Habits by James Clear","Penguin","books",399,33,4.9,500,"#1 NYT bestseller. Build good habits, break bad ones. MRP ₹599.",["book","selfhelp","habits"],PIC("atomichabits")),
  mk("Rich Dad Poor Dad by Robert Kiyosaki","Plata Publishing","books",299,25,4.8,600,"World's #1 personal finance book. MRP ₹399.",["book","finance","richdad"],PIC("richdadpd")),
  mk("The Psychology of Money by Morgan Housel","Harriman House","books",449,10,4.9,400,"Timeless lessons on wealth & decision-making. MRP ₹499.",["book","psychology","money"],PIC("psychmoney")),
  mk("Classmate Pulse Spiral Notebook 200pg","Classmate","books",80,0,4.5,2000,"Hard cover, 70 GSM paper, ruled. MRP ₹80.",["notebook","stationery","school"],PIC("classmate1")),
  mk("Staedtler Colour Pencil Set 24 Shades","Staedtler","books",349,0,4.7,350,"Break-resistant, vibrant pigments, hexagonal barrel. MRP ₹349.",["pencil","art","staedtler"],PIC("staedtler24")),

  // BEAUTY & PERSONAL CARE
  mk("Mamaearth Ubtan Face Wash 100ml","Mamaearth","beauty",299,14,4.6,400,"Turmeric & saffron, paraben-free. MRP ₹349.",["mamaearth","facewash","ubtan"],PIC("mamaearth1")),
  mk("Minimalist 10% Niacinamide Serum 30ml","Minimalist","beauty",599,0,4.7,250,"Reduces pores, fine lines & excess sebum. MRP ₹599.",["minimalist","serum","niacinamide"],PIC("minimalist1")),
  mk("L'Oreal Paris Revitalift Day Cream 50ml","L'Oreal","beauty",849,0,4.6,150,"Pro-Retinol + Centella, 48H hydration. MRP ₹849.",["loreal","moisturiser","retinol"],PIC("loreal1")),
  mk("Biotique Bio Honey Water Toner 120ml","Biotique","beauty",199,0,4.5,300,"Paraben-free, brightening, ayurvedic. MRP ₹199.",["biotique","toner","ayurvedic"],PIC("biotique1")),

  // GROCERIES / FOOD
  mk("Amul Pure Cow Ghee 1L","Amul","groceries",630,0,4.8,500,"Agmark certified, traditional bilona process. MRP ₹630.",["amul","ghee","dairy"],PIC("amulghee")),
  mk("Tata Tea Gold 500g","Tata","groceries",265,0,4.7,800,"Finest Assam & Dooars leaves, strong brew. MRP ₹265.",["tata","tea","assam"],PIC("tatatea")),
  mk("Nescafe Classic Instant Coffee 200g","Nescafe","groceries",430,0,4.8,600,"100% pure soluble coffee, rich aroma. MRP ₹430.",["nescafe","coffee","instant"],PIC("nescafe1")),
  mk("MDH Chole Masala 100g","MDH","groceries",85,0,4.7,1000,"Authentic blend of 14 spices. MRP ₹85.",["mdh","masala","spices"],PIC("mdhmasala")),
  mk("Maggi 2-Minute Noodles Masala 12pk","Nestle","groceries",215,0,4.6,1500,"Pack of 12 x 70g. MRP ₹215.",["maggi","noodles","instant"],PIC("maggi1")),
  mk("Parle-G Original Glucose Biscuits 800g","Parle","groceries",65,0,4.8,3000,"World's largest selling biscuit brand. MRP ₹65.",["parle","biscuit","snack"],PIC("parleg")),
  mk("Surf Excel Easy Wash Detergent 3kg","Surf Excel","groceries",395,0,4.7,500,"Removes tough stains even in cold water. MRP ₹395.",["surfexcel","detergent","laundry"],PIC("surfexcel")),
];

export default MOCK_PRODUCTS;
