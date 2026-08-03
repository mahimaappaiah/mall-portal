/**
 * Transactions: Orders & Reservations Endpoints
 */

const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const axios = require('axios');
const { buildHandoffURL } = require('../utils/qrhandoff');

// Rate Limiters
const orderLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10,
  message: { success: false, error: 'Too many order requests. Rate limit is 10 per minute.' },
  standardHeaders: true,
  legacyHeaders: false
});

const reservationLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10,
  message: { success: false, error: 'Too many reservation requests. Rate limit is 10 per minute.' },
  standardHeaders: true,
  legacyHeaders: false
});

module.exports = function(prisma) {

  // POST /api/orders
  router.post('/orders', orderLimiter, async (req, res) => {
    try {
      const { brand_id, item_name, quantity, instructions, user_name, user_phone } = req.body;

      if (!brand_id || !item_name || !quantity || !user_phone) {
        return res.status(400).json({
          success: false,
          error: 'brand_id, item_name, quantity, and user_phone are required'
        });
      }

      const brand = await prisma.brand.findUnique({
        where: { id: Number(brand_id) }
      });

      if (!brand) {
        return res.status(404).json({ success: false, error: 'Brand not found' });
      }

      // 1. Save order to DB
      const order = await prisma.order.create({
        data: {
          brand_id: brand.id,
          user_phone: String(user_phone),
          user_name: user_name || null,
          item_name: String(item_name),
          quantity: Number(quantity),
          instructions: instructions || null,
          status: 'pending'
        }
      });

      // 2. Log activity
      await prisma.activityLog.create({
        data: {
          brand_id: brand.id,
          event_type: 'order',
          user_phone: String(user_phone),
          metadata: { order_id: order.id, item_name, quantity }
        }
      });

      // 3. Webhook delivery attempt
      let orderStatus = 'saved_locally';
      const qr_url = `${req.protocol}://${req.get('host')}/api/brands/${brand.id}/qr?user_phone=${encodeURIComponent(user_phone)}&type=order&item_name=${encodeURIComponent(item_name)}&quantity=${quantity}`;

      if (brand.webhook_url) {
        try {
          await axios.post(brand.webhook_url, {
            event: 'order.created',
            order_id: order.id,
            brand_id: brand.id,
            user_name,
            user_phone,
            item_name,
            quantity,
            instructions,
            timestamp: new Date().toISOString()
          }, { timeout: 3000 });

          orderStatus = 'forwarded';
          await prisma.order.update({
            where: { id: order.id },
            data: { status: 'forwarded' }
          });
        } catch (webhookErr) {
          console.warn(`Webhook call failed for brand ${brand.id}: ${webhookErr.message}`);
          orderStatus = 'saved_locally';
        }
      }

      return res.status(201).json({
        success: true,
        order_id: order.id,
        status: orderStatus,
        qr_url
      });
    } catch (err) {
      console.error('Error in POST /api/orders:', err);
      return res.status(500).json({ success: false, error: 'Failed to create order' });
    }
  });

  // POST /api/reservations
  router.post('/reservations', reservationLimiter, async (req, res) => {
    try {
      const { brand_id, user_name, user_phone, guest_count, preferred_time, preferred_date } = req.body;

      if (!brand_id || !user_phone || !guest_count || !preferred_time || !preferred_date) {
        return res.status(400).json({
          success: false,
          error: 'brand_id, user_phone, guest_count, preferred_time, and preferred_date are required'
        });
      }

      const brand = await prisma.brand.findUnique({
        where: { id: Number(brand_id) }
      });

      if (!brand) {
        return res.status(404).json({ success: false, error: 'Brand not found' });
      }

      // 1. Save reservation to DB
      const reservation = await prisma.reservation.create({
        data: {
          brand_id: brand.id,
          user_phone: String(user_phone),
          user_name: user_name || null,
          guest_count: Number(guest_count),
          preferred_time: String(preferred_time),
          preferred_date: String(preferred_date),
          status: 'pending'
        }
      });

      // 2. Log activity
      await prisma.activityLog.create({
        data: {
          brand_id: brand.id,
          event_type: 'reservation',
          user_phone: String(user_phone),
          metadata: { reservation_id: reservation.id, guest_count, preferred_time, preferred_date }
        }
      });

      // 3. Webhook delivery attempt
      let resStatus = 'saved_locally';
      const qr_url = `${req.protocol}://${req.get('host')}/api/brands/${brand.id}/qr?user_phone=${encodeURIComponent(user_phone)}&type=reservation&guest_count=${guest_count}&preferred_time=${encodeURIComponent(preferred_time)}&preferred_date=${encodeURIComponent(preferred_date)}`;

      if (brand.webhook_url) {
        try {
          await axios.post(brand.webhook_url, {
            event: 'reservation.created',
            reservation_id: reservation.id,
            brand_id: brand.id,
            user_name,
            user_phone,
            guest_count,
            preferred_time,
            preferred_date,
            timestamp: new Date().toISOString()
          }, { timeout: 3000 });

          resStatus = 'forwarded';
          await prisma.reservation.update({
            where: { id: reservation.id },
            data: { status: 'forwarded' }
          });
        } catch (webhookErr) {
          console.warn(`Webhook call failed for brand ${brand.id}: ${webhookErr.message}`);
          resStatus = 'saved_locally';
        }
      }

      return res.status(201).json({
        success: true,
        reservation_id: reservation.id,
        status: resStatus,
        qr_url
      });
    } catch (err) {
      console.error('Error in POST /api/reservations:', err);
      return res.status(500).json({ success: false, error: 'Failed to create reservation' });
    }
  });

  return router;
};
