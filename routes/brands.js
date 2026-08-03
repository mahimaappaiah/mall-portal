/**
 * Brand Catalog, Discovery & QR Handoff Endpoints
 */

const express = require('express');
const router = express.Router();
const {
  calculateTrendingScore,
  calculateFinalScore,
  checkInStock
} = require('../utils/ranking');
const { buildHandoffURL, streamQRCodePNG } = require('../utils/qrhandoff');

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

      // 1. Fetch user & preference if user_phone provided
      let userPref = null;
      let userFloor = floor || null;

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

      // 2. Query brands
      const whereClause = {};
      if (category) {
        whereClause.category = { equals: String(category).toLowerCase() };
      }

      const allBrands = await prisma.brand.findMany({
        where: whereClause
      });

      // 3. Process ranking & stock check for each brand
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

      // 4. Filter by stock if size parameter provided
      let filteredBrands = rankedBrands;
      if (size) {
        filteredBrands = filteredBrands.filter(b => b.in_stock);
      }

      // 5. Sort by final_score DESC (Platinum / higher score first)
      filteredBrands.sort((a, b) => b.final_score - a.final_score);

      return res.status(200).json({ brands: filteredBrands });
    } catch (err) {
      console.error('Error in GET /api/brands:', err);
      return res.status(500).json({ success: false, error: 'Failed to fetch brands' });
    }
  });

  // GET /api/brands/:id
  router.get('/brands/:id', async (req, res) => {
    try {
      const brandId = parseInt(req.params.id, 10);
      if (isNaN(brandId)) {
        return res.status(400).json({ success: false, error: 'Invalid brand ID' });
      }

      const brand = await prisma.brand.findUnique({
        where: { id: brandId }
      });

      if (!brand) {
        return res.status(404).json({ success: false, error: 'Brand not found' });
      }

      const trending_score = await calculateTrendingScore(brand.id, prisma);

      // Log view activity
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

      const brand = await prisma.brand.findUnique({
        where: { id: brandId }
      });

      if (!brand) {
        return res.status(404).send('Brand not found');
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
