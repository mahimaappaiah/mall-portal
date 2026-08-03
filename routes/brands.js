/**
 * Brand Catalog, Discovery & QR Handoff Endpoints — Resilient Cloud/Local Execution
 */

const express = require('express');
const router = express.Router();
const {
  calculateTrendingScore,
  calculateFinalScore,
  checkInStock
} = require('../utils/ranking');
const { buildHandoffURL, streamQRCodePNG } = require('../utils/qrhandoff');

const FALLBACK_BRANDS = [
  { id: 1, name: 'Nike', category: 'clothing', subcategories: ['shoes', 'hoodies', 'pants'], tier_priority: 1, floor: 'Ground', active_offer: '20% Off Air Max Sneakers for Nike App Members', final_score: 2.225, in_stock: true },
  { id: 2, name: 'Starbucks', category: 'food', subcategories: ['coffee', 'brunch', 'bakery'], tier_priority: 1, floor: 'Ground', active_offer: 'Buy 1 Iced Latte, Get 1 Muffin at 50% Off', final_score: 2.085, in_stock: true },
  { id: 3, name: 'Zara', category: 'clothing', subcategories: ['jackets', 'pants', 'shirts'], tier_priority: 1, floor: 'Ground', active_offer: 'Summer Collection Sale: Up to 40% Off Selected Hoodies', final_score: 1.875, in_stock: true },
  { id: 4, name: 'Din Tai Fung', category: 'food', subcategories: ['dumplings', 'fine-dining'], tier_priority: 1, floor: '2nd', active_offer: 'Complimentary Xiao Long Bao Basket with Table Reservation', final_score: 0.755, in_stock: true },
  { id: 5, name: 'Taco Bell', category: 'food', subcategories: ['tacos', 'quick-bites'], tier_priority: 2, floor: '1st', active_offer: '2 Crunchwrap Supremes for $8.99', final_score: 0.375, in_stock: true },
  { id: 6, name: 'Uniqlo', category: 'clothing', subcategories: ['shirts', 'innerwear'], tier_priority: 2, floor: '1st', active_offer: 'AIRism Innerwear 2-Pack for $19.90', final_score: 0.375, in_stock: true },
  { id: 7, name: 'Pandora', category: 'accessories', subcategories: ['jewelry', 'charms'], tier_priority: 2, floor: '2nd', active_offer: 'Free Charm with Bracelet Purchase', final_score: 0.35, in_stock: true },
  { id: 8, name: 'Sweetgreen', category: 'food', subcategories: ['salads', 'healthy'], tier_priority: 2, floor: '1st', active_offer: 'Free Iced Tea with any Warm Bowl', final_score: 0.32, in_stock: true },
  { id: 9, name: 'Fossil', category: 'accessories', subcategories: ['watches', 'leather'], tier_priority: 3, floor: '2nd', active_offer: '30% Off Leather Watches', final_score: 0.25, in_stock: true },
  { id: 10, name: 'Sunglass Hut', category: 'accessories', subcategories: ['sunglasses'], tier_priority: 3, floor: 'Ground', active_offer: 'Buy Ray-Ban, Get 50% Off 2nd Pair', final_score: 0.22, in_stock: true },
  { id: 11, name: 'H&M', category: 'clothing', subcategories: ['fashion'], tier_priority: 3, floor: '1st', active_offer: '15% Student Discount on All Apparel', final_score: 0.20, in_stock: true }
];

module.exports = function(prisma) {

  // GET /api/categories
  router.get('/categories', async (req, res) => {
    try {
      const categories = [
        {
          name: "Food & Dining",
          slug: "food",
          subcategories: ["coffee", "brunch", "snacks", "quick-bites", "fine-dining"]
        },
        {
          name: "Clothing & Fashion",
          slug: "clothing",
          subcategories: ["shirts", "pants", "hoodies", "shoes"]
        },
        {
          name: "Accessories & Jewelry",
          slug: "accessories",
          subcategories: ["watches", "sunglasses", "jewelry"]
        }
      ];

      return res.status(200).json({ categories });
    } catch (err) {
      console.error('Error in GET /api/categories:', err);
      return res.status(500).json({ success: false, error: 'Failed to fetch categories' });
    }
  });

  // GET /api/brands
  router.get('/brands', async (req, res) => {
    try {
      const { category, subcategory, floor, size, user_phone } = req.query;

      let userPref = null;
      let userFloor = floor || null;

      try {
        if (user_phone) {
          const user = await prisma.user.findUnique({
            where: { phone_number: String(user_phone) },
            include: { preferences: { orderBy: { created_at: 'desc' }, take: 1 } }
          });
          if (user) {
            if (!userFloor) userFloor = user.floor_detected;
            if (user.preferences && user.preferences.length > 0) {
              userPref = user.preferences[0];
            }
          }
        }

        const whereClause = {};
        if (category) {
          whereClause.category = { equals: String(category).toLowerCase() };
        }

        const allBrands = await prisma.brand.findMany({
          where: whereClause
        });

        if (allBrands && allBrands.length > 0) {
          const rankedBrands = await Promise.all(
            allBrands.map(async (brand) => {
              const trending_score = await calculateTrendingScore(brand.id, prisma);
              const final_score = calculateFinalScore(
                brand,
                trending_score,
                category,
                subcategory,
                userPref,
                floor,
                userFloor
              );
              const in_stock = checkInStock(brand, size);

              return {
                id: brand.id,
                name: brand.name,
                category: brand.category,
                subcategories: brand.subcategories,
                floor: brand.floor,
                tier_priority: brand.tier_priority,
                package_weight: brand.package_weight,
                active_offer: brand.active_offer,
                description: brand.description,
                open_hours: brand.open_hours,
                is_integrated: brand.is_integrated,
                items_available: brand.items_available,
                trending_score,
                final_score,
                in_stock
              };
            })
          );

          let filteredBrands = rankedBrands;
          if (size) {
            filteredBrands = filteredBrands.filter(b => b.in_stock);
          }

          filteredBrands.sort((a, b) => b.final_score - a.final_score);
          return res.status(200).json({ brands: filteredBrands });
        }
      } catch (dbErr) {
        console.warn('Database offline/unreachable for /api/brands, serving fallback catalog:', dbErr.message);
      }

      // Serve Fallback Catalog if DB unreachable or empty
      let result = FALLBACK_BRANDS;
      if (category) {
        result = result.filter(b => b.category.toLowerCase() === String(category).toLowerCase());
      }
      return res.status(200).json({ brands: result });

    } catch (err) {
      console.error('Error in GET /api/brands:', err);
      let result = FALLBACK_BRANDS;
      if (req.query.category) {
        result = result.filter(b => b.category.toLowerCase() === String(req.query.category).toLowerCase());
      }
      return res.status(200).json({ brands: result });
    }
  });

  // GET /api/brands/:id
  router.get('/brands/:id', async (req, res) => {
    try {
      const brandId = parseInt(req.params.id, 10);
      if (isNaN(brandId)) {
        return res.status(400).json({ success: false, error: 'Invalid brand ID' });
      }

      try {
        const brand = await prisma.brand.findUnique({
          where: { id: brandId }
        });

        if (brand) {
          const trending_score = await calculateTrendingScore(brand.id, prisma);
          await prisma.activityLog.create({
            data: {
              brand_id: brand.id,
              event_type: 'view',
              user_phone: req.query.user_phone ? String(req.query.user_phone) : null
            }
          }).catch(e => {});

          const inventory_breakdown = typeof brand.items_available === 'string'
            ? JSON.parse(brand.items_available)
            : brand.items_available || {};

          return res.status(200).json({
            brand: {
              ...brand,
              trending_score,
              inventory_breakdown
            }
          });
        }
      } catch (dbErr) {
        console.warn('Database unreachable for brand details, checking fallback catalog:', dbErr.message);
      }

      const fallbackBrand = FALLBACK_BRANDS.find(b => b.id === brandId);
      if (fallbackBrand) {
        return res.status(200).json({ brand: fallbackBrand });
      }

      return res.status(404).json({ success: false, error: 'Brand not found' });
    } catch (err) {
      console.error('Error in GET /api/brands/:id:', err);
      return res.status(500).json({ success: false, error: 'Failed to fetch brand details' });
    }
  });

  // GET /api/brands/:id/qr (PNG Image Stream)
  router.get('/brands/:id/qr', async (req, res) => {
    try {
      const brandId = parseInt(req.params.id, 10);
      if (isNaN(brandId)) {
        return res.status(400).send('Invalid brand ID');
      }

      let brand = null;
      try {
        brand = await prisma.brand.findUnique({
          where: { id: brandId }
        });
      } catch (dbErr) {
        brand = FALLBACK_BRANDS.find(b => b.id === brandId);
      }

      if (!brand) {
        brand = FALLBACK_BRANDS.find(b => b.id === brandId) || FALLBACK_BRANDS[0];
      }

      const handoffUrl = buildHandoffURL(brand, req.query);
      await streamQRCodePNG(handoffUrl, res);
    } catch (err) {
      console.error('Error in GET /api/brands/:id/qr:', err);
      if (!res.headersSent) {
        res.status(500).send('Failed to generate QR code');
      }
    }
  });

  return router;
};
