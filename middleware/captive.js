/**
 * Network Gateway Middleware (ESP32 Captive Portal Simulator)
 */

const jwt = require('jsonwebtoken');

// Simple hash generator for deterministic simulated MAC address from IP
function getSimulatedMAC(ip) {
  let hash = 0;
  const str = ip || '127.0.0.1';
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  const hex = Math.abs(hash).toString(16).padStart(12, '0');
  return hex.match(/.{1,2}/g).join(':').toUpperCase();
}

function captiveGatewayMiddleware(prisma) {
  return async (req, res, next) => {
    const authHeader = req.headers.authorization;
    const path = req.path;

    // Public / Whitelisted route check
    const isPublicRoute = 
      path.startsWith('/api/auth/') ||
      path === '/portal' ||
      path === '/discovery' ||
      path === '/' ||
      path === '/health' ||
      path === '/admin' ||
      path === '/dashboard' ||
      (path.startsWith('/api/brands/') && path.endsWith('/qr')) ||
      path.startsWith('/public/');

    let user = null;
    let tokenValid = false;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'mall_captive_jwt_secret_key_2026');
        req.user = decoded;
        tokenValid = true;
      } catch (err) {
        tokenValid = false;
      }
    }

    const clientIP = req.ip || req.connection?.remoteAddress || '127.0.0.1';
    const simulatedMAC = getSimulatedMAC(clientIP);

    // Asynchronously log captive gateway "probe" event to ActivityLog
    if (prisma) {
      prisma.activityLog.create({
        data: {
          event_type: 'probe',
          user_phone: req.user?.phone_number || null,
          metadata: {
            ip: clientIP,
            mac_address: simulatedMAC,
            path: req.originalUrl,
            method: req.method,
            user_agent: req.headers['user-agent'] || 'unknown',
            authenticated: tokenValid
          }
        }
      }).catch(err => {
        console.error('Failed to log captive probe event:', err.message);
      });
    }

    if (isPublicRoute || tokenValid) {
      return next();
    }

    // If missing/invalid JWT and hitting protected endpoint, issue 302 Redirect to Captive Portal
    if (req.headers['accept']?.includes('text/html')) {
      return res.redirect(302, '/portal');
    }

    return res.status(302).redirect('/portal');
  };
}

module.exports = captiveGatewayMiddleware;
