/* =========================================================
   VINOD FARMS — ALL EDITABLE DATA LIVES IN THIS FILE
   Change prices, stock, phone number, location etc. here.
   (Values marked "CONFIRM" are placeholders — check with the owner.)
   ========================================================= */

const FARM = {
  name: "Abi Farms",
  tagline: "Pure milk from happy native cows",
  owner: "Mr. Vinod",
  phone: "+91 72008 97764",
  whatsapp: "917200897764",          // number without + for WhatsApp link
  upiId: "",                         // TODO: put the real UPI ID here, e.g. "7200897764@okaxis" (empty = UPI button hidden)
  address: "Poorandampalayam Post, Opp. Transformer, Parayan Kadu, Pachapalayam, Kurumbapalayam, S.S. Kulam, Tamil Nadu 641107",
  mapsLink: "https://maps.app.goo.gl/ips8h7N4PQmXZC988", // Google Maps link to the farm (used for "Get directions")
  lat: 11.1046,                      // Kurumbapalayam village centre (approx.) — for the exact farm, long-press it in Google Maps and paste here
  lng: 77.0293,
  addressTa: "பூரண்டாம்பாளையம் அஞ்சல், டிரான்ஸ்பார்மர் எதிரில், பறையன் காடு, பச்சபாளையம், குரும்பபாளையம், எஸ்.எஸ்.குளம், தமிழ்நாடு 641107", // check Tamil spelling
  hours: "Deliveries 5:30–8:30 AM & 4:30–7:00 PM",
  hoursTa: "டெலிவரி நேரம்: காலை 5:30–8:30 & மாலை 4:30–7:00",

  dailyMilkLitres: 250,              // milk available every day (litres)
  seempalPerDay: 8,                  // Seempal portions available today (0 = not available)
  deliveryFee: 20,                   // ₹ per delivery
  freeDeliveryAbove: 300,            // free delivery for orders above this amount
  deliveryPartner: { name: "Ramesh", phone: "+91 72008 97764" } // farm number for now; change to Ramesh's number if you want
};

/* Each product has one or more "variants".
   price = rupees for every `per` units.   e.g. per:1 unit:"L" price:60  →  ₹60 per litre
   min / step = smallest amount and how much the + / − buttons change. */
const PRODUCTS = [
  {
    id: "a2-milk", category: "milk", isMilk: true,
    name: "A2 Kangayam Cow Milk", tamil: "காங்கேயம் பசும்பால்",
    badge: "Native breed", icon: "milk",
    desc: "From our native Kangayam cows. Contains only the A2 type of beta-casein protein. Fresh from this morning's milking.",
    variantLabel: "Fat content",
    variants: [
      { id: "full",  label: "Full cream · ~5% fat",  unit: "L", min: 0.5, step: 0.5, per: 1, price: 90 },
      { id: "toned", label: "Toned · ~3% fat",       unit: "L", min: 0.5, step: 0.5, per: 1, price: 85 },
      { id: "low",   label: "Low fat · ~1.5% fat",   unit: "L", min: 0.5, step: 0.5, per: 1, price: 80 }
    ]
  },
  {
    id: "a1-milk", category: "milk", isMilk: true,
    name: "A1 Farm Fresh Milk", tamil: "பசும்பால்",
    badge: "Daily fresh", icon: "milk",
    desc: "Fresh, creamy milk from our crossbred cows. Great for tea, coffee and curd at an everyday price.",
    variantLabel: "Fat content",
    variants: [
      { id: "full",  label: "Full cream · ~4.5% fat", unit: "L", min: 0.5, step: 0.5, per: 1, price: 70 },  // owner's rate: ₹70/L (₹35 per ½ L)
      { id: "toned", label: "Toned · ~3% fat",        unit: "L", min: 0.5, step: 0.5, per: 1, price: 65 },  // CONFIRM
      { id: "low",   label: "Low fat · ~1.5% fat",    unit: "L", min: 0.5, step: 0.5, per: 1, price: 60 }   // CONFIRM
    ]
  },
  {
    id: "curd", category: "dairy",
    name: "Farm Fresh Curd", tamil: "தயிர்",
    badge: "Set fresh daily", icon: "curd",
    desc: "Thick, naturally set curd made every day from our own milk. No preservatives, no thickeners.",
    variantLabel: "Pack size",
    // Market check (Dec 2026): private brands ~₹42 per 500 g and ~₹80 per kg; Milky Mist ~₹100/kg.
    variants: [
      { id: "500",  label: "500 g pack", unit: "pack", min: 1, step: 1, per: 1, price: 40 },
      { id: "1000", label: "1 kg pack",  unit: "pack", min: 1, step: 1, per: 1, price: 78 }
    ]
  },
  {
    id: "ghee", category: "dairy",
    name: "Pure Cow Ghee", tamil: "நெய்",
    badge: "Homemade", icon: "ghee",
    desc: "Slow-cooked from butter made with our own milk. Rich aroma, golden grainy texture.",
    variantLabel: "Jar size",
    variants: [
      { id: "200", label: "200 ml jar", unit: "jar", min: 1, step: 1, per: 1, price: 180 },
      { id: "500", label: "500 ml jar", unit: "jar", min: 1, step: 1, per: 1, price: 420 },
      { id: "1000", label: "1 litre jar", unit: "jar", min: 1, step: 1, per: 1, price: 800 }
    ]
  },
  {
    id: "butter", category: "dairy",
    name: "Fresh White Butter", tamil: "வெண்ணெய்",
    badge: "", icon: "butter",
    desc: "Hand-churned butter. Choose salted for toast, or unsalted for cooking and sweets.",
    variantLabel: "Type",
    variants: [
      { id: "salted-200",   label: "Salted · 200 g",   unit: "pack", min: 1, step: 1, per: 1, price: 120 },
      { id: "unsalted-200", label: "Unsalted · 200 g", unit: "pack", min: 1, step: 1, per: 1, price: 115 },
      { id: "unsalted-500", label: "Unsalted · 500 g", unit: "pack", min: 1, step: 1, per: 1, price: 270 }
    ]
  },
  {
    id: "cheese", category: "dairy",
    name: "Farm Cheese", tamil: "பாலாடைக்கட்டி",
    badge: "", icon: "cheese",
    desc: "Soft farm cheese made in small batches. Available salted and unsalted.",
    variantLabel: "Type",
    variants: [
      { id: "salted",   label: "Salted · 200 g",   unit: "pack", min: 1, step: 1, per: 1, price: 160 },
      { id: "unsalted", label: "Unsalted · 200 g", unit: "pack", min: 1, step: 1, per: 1, price: 155 }
    ]
  },
  {
    id: "seempal", category: "special", isLimited: true,
    name: "Seempal (Colostrum Milk Pudding)", tamil: "சீம்பால்",
    badge: "Limited · First come first served", icon: "seempal",
    desc: "A traditional treat made by steaming the thick first milk (colostrum) a cow gives in the first days after calving, with jaggery/sugar and cardamom. Soft, jelly-like and rich in protein. Only available when a cow has just calved.",
    variantLabel: "Portion",
    variants: [
      { id: "250", label: "250 g portion", unit: "portion", min: 1, step: 1, per: 1, price: 150 }
    ]
  },
  {
    id: "manure", category: "farm",
    name: "Cow Dung Manure (Solid)", tamil: "சாணம் / எரு",
    badge: "Organic", icon: "manure",
    desc: "Natural fertiliser for gardens and fields. Also used for traditional courtyard cleaning (சாணம் தெளித்தல்). Small packs for homes, tractor loads for farms.",
    variantLabel: "Buy in",
    variants: [
      { id: "g",    label: "Grams (home use)",  unit: "g",    min: 500, step: 500, per: 1000, price: 10 },
      { id: "kg",   label: "Kilograms",         unit: "kg",   min: 1,   step: 1,   per: 1,    price: 10 },
      { id: "load", label: "Tractor load (~2 tonnes)", unit: "load", min: 1, step: 1, per: 1, price: 3000 }
    ]
  },
  {
    id: "gomutra", category: "farm",
    name: "Go-mutra (Cow Urine)", tamil: "கோமியம்",
    badge: "", icon: "gomutra",
    desc: "Collected from our native cows and filtered. Traditionally used in poojas and as an organic plant spray. Not for drinking.",
    variantLabel: "Bottle",
    variants: [
      { id: "20",  label: "20 ml bottle",  unit: "bottle", min: 1, step: 1, per: 1, price: 10 },
      { id: "200", label: "200 ml bottle", unit: "bottle", min: 1, step: 1, per: 1, price: 40 }
    ]
  }
];

const CATEGORIES = [
  { id: "all",     label: "All" },
  { id: "milk",    label: "Milk" },
  { id: "dairy",   label: "Curd, Ghee, Butter & Cheese" },
  { id: "special", label: "Seempal Special" },
  { id: "farm",    label: "Farm Products" }
];

/* Real customer reviews go here (ask customers, then add them).
   Example: { name: "Customer name", rating: 5, text: "Their words", date: "2026-12-01" } */
const REVIEWS = [];
