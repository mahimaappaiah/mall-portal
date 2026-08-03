/**
 * Database Seeder Script — 11+ Brands Catalog
 */

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const BRANDS_SEED_DATA = [
  {
    name: "Starbucks",
    category: "food",
    subcategories: ["coffee", "brunch"],
    tier_priority: 1,
    package_weight: 1.0,
    floor: "Ground",
    active_offer: "Buy 1 Iced Latte, Get 1 Muffin at 50% Off",
    description: "Premium handcrafted coffee, espresso drinks, teas, and fresh breakfast items.",
    open_hours: "07:00 AM - 10:00 PM",
    is_integrated: true,
    webhook_url: "https://api.starbucks.com/webhooks/mall-orders",
    external_url: "https://starbucks.com/order",
    items_available: {
      "coffee": { "Standard": 50, "Large": 40 },
      "brunch": { "Standard": 20 }
    }
  },
  {
    name: "Taco Bell",
    category: "food",
    subcategories: ["snacks", "quick-bites"],
    tier_priority: 2,
    package_weight: 0.75,
    floor: "1st",
    active_offer: "2 Crunchwrap Supremes for $8.99",
    description: "Fast-casual Mexican-inspired tacos, burritos, quesadillas, and nachos.",
    open_hours: "10:00 AM - 11:00 PM",
    is_integrated: false,
    external_url: "https://tacobell.com/order",
    items_available: {
      "snacks": { "Standard": 35 },
      "quick-bites": { "Standard": 50 }
    }
  },
  {
    name: "Din Tai Fung",
    category: "food",
    subcategories: ["fine-dining", "brunch"],
    tier_priority: 1,
    package_weight: 1.0,
    floor: "2nd",
    active_offer: "Complimentary Xiao Long Bao Basket with Table Reservation",
    description: "World-renowned Taiwanese restaurant famous for soup dumplings and noodle bowls.",
    open_hours: "11:00 AM - 09:30 PM",
    is_integrated: true,
    webhook_url: "https://dintaifung.com/api/reservations/mall",
    external_url: "https://dintaifung.com/reserve",
    items_available: {
      "brunch": { "Standard": 15 },
      "fine-dining": { "Standard": 25 }
    }
  },
  {
    name: "Sweetgreen",
    category: "food",
    subcategories: ["brunch", "snacks"],
    tier_priority: 3,
    package_weight: 0.50,
    floor: "1st",
    active_offer: "10% off any Warm Bowl or Salad",
    description: "Healthy plant-forward warm bowls, salads, and seasonal organic plates.",
    open_hours: "10:30 AM - 09:00 PM",
    is_integrated: false,
    external_url: "https://sweetgreen.com/menu",
    items_available: {
      "brunch": { "Standard": 12 },
      "snacks": { "Standard": 30 }
    }
  },
  {
    name: "Zara",
    category: "clothing",
    subcategories: ["shirts", "pants", "hoodies"],
    tier_priority: 1,
    package_weight: 1.0,
    floor: "Ground",
    active_offer: "Summer Collection Sale: Up to 40% Off Selected Hoodies",
    description: "Modern fashion apparel, trendy shirts, trousers, jackets, and accessories.",
    open_hours: "10:00 AM - 10:00 PM",
    is_integrated: true,
    webhook_url: "https://api.zara.com/mall-integration/orders",
    external_url: "https://zara.com/shop",
    items_available: {
      "hoodie": { "S": 5, "M": 8, "L": 4, "XL": 2 },
      "shirts": { "S": 10, "M": 12, "L": 0, "XL": 6 },
      "pants": { "30": 4, "32": 6, "34": 2 }
    }
  },
  {
    name: "Uniqlo",
    category: "clothing",
    subcategories: ["shirts", "hoodies", "pants"],
    tier_priority: 2,
    package_weight: 0.75,
    floor: "1st",
    active_offer: "AIRism Innerwear 2-Pack for $19.90",
    description: "Japanese casual wear apparel offering minimalist high-quality basics.",
    open_hours: "10:00 AM - 09:30 PM",
    is_integrated: false,
    external_url: "https://uniqlo.com/store",
    items_available: {
      "hoodie": { "S": 3, "M": 0, "L": 5, "XL": 4 },
      "shirts": { "S": 8, "M": 15, "L": 10, "XL": 3 },
      "pants": { "28": 2, "30": 5, "32": 4 }
    }
  },
  {
    name: "H&M",
    category: "clothing",
    subcategories: ["shirts", "pants", "shoes"],
    tier_priority: 3,
    package_weight: 0.50,
    floor: "2nd",
    active_offer: "Garment Recycling Bonus: 15% Off Your Next Purchase",
    description: "Affordable fast-fashion clothing, shoes, and street style essentials.",
    open_hours: "10:00 AM - 09:00 PM",
    is_integrated: false,
    external_url: "https://hm.com/shop",
    items_available: {
      "shirts": { "S": 6, "M": 4, "L": 2, "XL": 0 },
      "pants": { "30": 3, "32": 0, "34": 5 },
      "shoes": { "8": 2, "9": 3, "10": 0 }
    }
  },
  {
    name: "Nike",
    category: "clothing",
    subcategories: ["shoes", "hoodies", "shirts"],
    tier_priority: 1,
    package_weight: 1.0,
    floor: "Ground",
    active_offer: "20% Off Air Max Sneakers for Nike App Members",
    description: "World-leading athletic footwear, sportswear, performance hoodies, and gear.",
    open_hours: "10:00 AM - 10:00 PM",
    is_integrated: true,
    webhook_url: "https://api.nike.com/webhooks/mall-orders",
    external_url: "https://nike.com/launch",
    items_available: {
      "shoes": { "7": 2, "8": 5, "9": 4, "10": 6, "11": 3 },
      "hoodie": { "S": 4, "M": 6, "L": 8, "XL": 2 },
      "shirts": { "S": 10, "M": 10, "L": 5 }
    }
  },
  {
    name: "Fossil",
    category: "accessories",
    subcategories: ["watches"],
    tier_priority: 2,
    package_weight: 0.75,
    floor: "3rd",
    active_offer: "Free Engraving on all Leather & Hybrid Smartwatches",
    description: "Classic American vintage watches, smartwatches, leather bags, and wallets.",
    open_hours: "10:00 AM - 09:00 PM",
    is_integrated: false,
    external_url: "https://fossil.com/watches",
    items_available: {
      "watches": { "Standard": 15, "Leather": 8, "Steel": 10 }
    }
  },
  {
    name: "Sunglass Hut",
    category: "accessories",
    subcategories: ["sunglasses"],
    tier_priority: 3,
    package_weight: 0.50,
    floor: "1st",
    active_offer: "Buy 1 Pair of Ray-Bans, Get 30% Off a Second Pair",
    description: "Premier specialty retailer of designer sunglasses and luxury eyewear.",
    open_hours: "10:00 AM - 09:30 PM",
    is_integrated: false,
    external_url: "https://sunglasshut.com/store",
    items_available: {
      "sunglasses": { "Standard": 25, "Polarized": 12 }
    }
  },
  {
    name: "Pandora",
    category: "accessories",
    subcategories: ["jewelry"],
    tier_priority: 2,
    package_weight: 0.75,
    floor: "2nd",
    active_offer: "Free Charm with Any Bracelet Purchase over $125",
    description: "Hand-finished sterling silver charm bracelets, rings, earrings, and necklaces.",
    open_hours: "10:00 AM - 09:00 PM",
    is_integrated: true,
    webhook_url: "https://api.pandora.net/mall/orders",
    external_url: "https://pandora.net/jewelry",
    items_available: {
      "jewelry": { "Charms": 30, "Bracelets": 15, "Rings": 10 }
    }
  }
];

async function seed() {
  console.log('🌱 Seeding Mall Brand Catalog database...');

  // Clean existing tables in reverse dependency order
  await prisma.activityLog.deleteMany({});
  await prisma.order.deleteMany({});
  await prisma.reservation.deleteMany({});
  await prisma.preference.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.brand.deleteMany({});

  console.log('Cleared existing database entries.');

  // 1. Seed Brands
  const createdBrands = [];
  for (const b of BRANDS_SEED_DATA) {
    const brand = await prisma.brand.create({
      data: b
    });
    createdBrands.push(brand);
    console.log(` Created Brand [${brand.id}] ${brand.name} (${brand.category} - ${brand.floor} Floor)`);
  }

  // 2. Seed Sample Users & Preferences
  const sampleUsers = [
    { phone_number: "+15550192834", name: "Alex Chen", email: "alex@example.com", floor_detected: "Ground" },
    { phone_number: "+15550192835", name: "Sophia Taylor", email: "sophia@example.com", floor_detected: "1st" },
    { phone_number: "+15550192836", name: "Marcus Johnson", email: "marcus@example.com", floor_detected: "2nd" }
  ];

  for (const u of sampleUsers) {
    const user = await prisma.user.create({
      data: u
    });

    await prisma.preference.create({
      data: {
        user_id: user.id,
        category: "clothing",
        subcategory: "hoodies",
        garment_type: "hoodie",
        size: "L"
      }
    });

    console.log(` Created User [${user.id}] ${user.name} (${user.phone_number})`);
  }

  // 3. Seed Activity Logs & Orders for Trending Score Simulation
  console.log('Seeding recent activity logs & sample transactions...');
  const starbucks = createdBrands.find(b => b.name === 'Starbucks');
  const zara = createdBrands.find(b => b.name === 'Zara');
  const nike = createdBrands.find(b => b.name === 'Nike');

  if (starbucks) {
    for (let i = 0; i < 8; i++) {
      await prisma.activityLog.create({
        data: {
          brand_id: starbucks.id,
          event_type: 'checkin',
          user_phone: '+15550192834',
          created_at: new Date()
        }
      });
    }
  }

  if (zara) {
    for (let i = 0; i < 5; i++) {
      await prisma.activityLog.create({
        data: {
          brand_id: zara.id,
          event_type: 'checkin',
          user_phone: '+15550192835',
          created_at: new Date()
        }
      });
    }
    await prisma.order.create({
      data: {
        brand_id: zara.id,
        user_phone: '+15550192835',
        user_name: 'Sophia Taylor',
        item_name: 'Hoodie',
        quantity: 1,
        status: 'saved_locally'
      }
    });
  }

  if (nike) {
    for (let i = 0; i < 10; i++) {
      await prisma.activityLog.create({
        data: {
          brand_id: nike.id,
          event_type: 'checkin',
          user_phone: '+15550192836',
          created_at: new Date()
        }
      });
    }
  }

  console.log('Seeding complete! 11+ brands successfully registered in catalog.');
}

seed()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
