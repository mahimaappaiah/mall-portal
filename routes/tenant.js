/**
 * Tenant Dashboard APIs (Inventory Management & Tenant Orders)
 */

const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const TENANT_JWT_SECRET = process.env.TENANT_JWT_SECRET || 'tenant_mall_secret_key_2026';

function tenantAuthMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: 'Unauthorized: Missing tenant JWT token' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, TENANT_JWT_SECRET);
    req.tenant = decoded;
    next();
  } catch (err) {
    // Also try general JWT secret as fallback for demonstration/flexibility
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'mall_captive_jwt_secret_key_2026');
      req.tenant = decoded;
      next();
    } catch (err2) {
      return res.status(403).json({ success: false, error: 'Forbidden: Invalid tenant JWT token' });
    }
  }
}

module.exports = function(prisma) {

  // Apply tenantAuthMiddleware to all tenant routes
  router.use(tenantAuthMiddleware);

  // POST /api/tenant/inventory/update
  router.post('/inventory/update', async (req, res) => {
    try {
      const { brand_id, item_name, garment_type, size, quantity } = req.body;

      const targetBrandId = brand_id || req.tenant?.brand_id;

      if (!targetBrandId || !size || quantity === undefined) {
        return res.status(400).json({
          success: false,
          error: 'brand_id, size, and quantity are required'
        });
      }

      const brand = await prisma.brand.findUnique({
        where: { id: Number(targetBrandId) }
      });

      if (!brand) {
        return res.status(404).json({ success: false, error: 'Brand not found' });
      }

      // Parse current items_available JSON structure
      let currentItems = {};
      if (brand.items_available) {
        currentItems = typeof brand.items_available === 'string'
          ? JSON.parse(brand.items_available)
          : brand.items_available;
      }

      const categoryKey = garment_type || item_name || 'general';

      if (!currentItems[categoryKey]) {
        currentItems[categoryKey] = {};
      }

      currentItems[categoryKey][size] = Number(quantity);

      // Update brand items_available in DB
      const updatedBrand = await prisma.brand.update({
        where: { id: brand.id },
        data: {
          items_available: currentItems
        }
      });

      return res.status(200).json({
        success: true,
        updated_item: {
          brand_id: brand.id,
          brand_name: brand.name,
          categoryKey,
          size,
          quantity: Number(quantity),
          items_available: updatedBrand.items_available
        }
      });
    } catch (err) {
      console.error('Error in POST /api/tenant/inventory/update:', err);
      return res.status(500).json({ success: false, error: 'Failed to update inventory' });
    }
  });

  // GET /api/tenant/orders
  router.get('/orders', async (req, res) => {
    try {
      const brand_id = req.query.brand_id || req.tenant?.brand_id;

      const whereClause = brand_id ? { brand_id: Number(brand_id) } : {};

      const [orders, reservations] = await Promise.all([
        prisma.order.findMany({
          where: whereClause,
          include: { brand: { select: { name: true, floor: true } } },
          orderBy: { created_at: 'desc' }
        }),
        prisma.reservation.findMany({
          where: whereClause,
          include: { brand: { select: { name: true, floor: true } } },
          orderBy: { created_at: 'desc' }
        })
      ]);

      return res.status(200).json({
        orders,
        reservations
      });
    } catch (err) {
      console.error('Error in GET /api/tenant/orders:', err);
      return res.status(500).json({ success: false, error: 'Failed to fetch tenant orders' });
    }
  });

  return router;
};
