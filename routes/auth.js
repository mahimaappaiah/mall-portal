/**
 * Authentication Endpoints (Register & Verify)
 */

const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');

const JWT_SECRET = process.env.JWT_SECRET || 'mall_captive_jwt_secret_key_2026';

// Rate Limiters
const registerLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  message: { success: false, error: 'Too many registration attempts. Please try again later.' },
  standardHeaders: true,
  legacyHeaders: false
});

const verifyLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  message: { success: false, error: 'Too many verification attempts. Please try again later.' },
  standardHeaders: true,
  legacyHeaders: false
});

module.exports = function(prisma) {

  // POST /api/auth/register
  router.post('/register', registerLimiter, async (req, res) => {
    try {
      const { name, phone_number, email, floor } = req.body;

      if (!phone_number) {
        return res.status(400).json({ success: false, error: 'phone_number is required' });
      }

      // Check if user already exists
      const existingUser = await prisma.user.findUnique({
        where: { phone_number }
      });

      if (existingUser) {
        return res.status(409).json({ success: false, error: 'User with this phone_number already exists' });
      }

      // Create new user
      const newUser = await prisma.user.create({
        data: {
          phone_number,
          name: name || null,
          email: email || null,
          floor_detected: floor || 'Ground'
        }
      });

      // Log initial checkin activity
      await prisma.activityLog.create({
        data: {
          event_type: 'checkin',
          user_phone: phone_number,
          metadata: { floor_detected: floor || 'Ground' }
        }
      });

      // Generate JWT
      const token = jwt.sign(
        { id: newUser.id, phone_number: newUser.phone_number, name: newUser.name },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      return res.status(201).json({
        success: true,
        user: newUser,
        token
      });
    } catch (err) {
      console.error('Error in /api/auth/register:', err);
      return res.status(500).json({ success: false, error: 'Server error during registration' });
    }
  });

  // POST /api/auth/verify
  router.post('/verify', verifyLimiter, async (req, res) => {
    try {
      const { phone_number } = req.body;

      if (!phone_number) {
        return res.status(400).json({ success: false, error: 'phone_number is required' });
      }

      let user = await prisma.user.findUnique({
        where: { phone_number },
        include: { preferences: true }
      });

      const is_returning = !!user;

      if (!user) {
        // Create basic profile for new guest user
        user = await prisma.user.create({
          data: {
            phone_number,
            floor_detected: 'Ground'
          },
          include: { preferences: true }
        });
      }

      // Log checkin activity
      await prisma.activityLog.create({
        data: {
          event_type: 'checkin',
          user_phone: phone_number,
          metadata: { is_returning }
        }
      });

      // Generate JWT
      const token = jwt.sign(
        { id: user.id, phone_number: user.phone_number, name: user.name },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      return res.status(200).json({
        success: true,
        is_returning,
        user,
        token
      });
    } catch (err) {
      console.error('Error in /api/auth/verify:', err);
      return res.status(500).json({ success: false, error: 'Server error during verification' });
    }
  });

  return router;
};
