/**
 * Mall Captive Portal & Brand Discovery Engine — Express Server Entry Point
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const { PrismaClient } = require('@prisma/client');

// Initialize Prisma ORM Client
const prisma = new PrismaClient();

// Import Middleware
const captiveGatewayMiddleware = require('./middleware/captive');

// Import Route Handlers
const authRoutes = require('./routes/auth');
const brandRoutes = require('./routes/brands');
const orderRoutes = require('./routes/orders');
const tenantRoutes = require('./routes/tenant');
const adminRoutes = require('./routes/admin');

const app = express();
app.set('trust proxy', 1);
const PORT = process.env.PORT || 3000;

// Security & Parsing Middleware
app.use(helmet({
  contentSecurityPolicy: false // Allow inline scripts and streaming QR media
}));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static backup directory
app.use('/public/backups', express.static(path.join(__dirname, 'backups')));

// Network Gateway Captive Portal Simulator Middleware
app.use(captiveGatewayMiddleware(prisma));

// Premium White-Themed Captive Portal Landing Page Route
app.get('/portal', (req, res) => {
  res.setHeader('Content-Type', 'text/html');
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>AXIONIX Smart Mall WiFi</title>
      <style>
        :root {
          --bg: #FFFFFF;
          --sec-bg: #F8FAFC;
          --card-bg: #FFFFFF;
          --border: #E5E7EB;
          --primary: #2563EB;
          --primary-hover: #1D4ED8;
          --accent: #38BDF8;
          --success: #22C55E;
          --text-primary: #111827;
          --text-secondary: #6B7280;
          --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
          --shadow-md: 0 4px 16px -1px rgba(0, 0, 0, 0.06), 0 2px 4px -1px rgba(0, 0, 0, 0.04);
          --shadow-lg: 0 12px 32px -4px rgba(0, 0, 0, 0.08), 0 4px 8px -2px rgba(0, 0, 0, 0.04);
        }

        body {
          font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
          background: radial-gradient(circle at 10% 10%, rgba(37, 99, 235, 0.03) 0%, transparent 45%),
                      radial-gradient(circle at 90% 85%, rgba(56, 189, 248, 0.04) 0%, transparent 45%),
                      var(--bg);
          background-image: linear-gradient(rgba(229, 231, 235, 0.4) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(229, 231, 235, 0.4) 1px, transparent 1px);
          background-size: 48px 48px;
          color: var(--text-primary);
          margin: 0;
          padding: 0;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          box-sizing: border-box;
          animation: fadeIn 0.6s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Top Navigation Header */
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 40px;
          border-bottom: 1px solid var(--border);
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(12px);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 700;
          font-size: 18px;
          color: var(--text-primary);
          letter-spacing: -0.2px;
        }

        .logo-icon {
          width: 34px;
          height: 34px;
          background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%);
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 16px;
          box-shadow: 0 4px 10px rgba(37, 99, 235, 0.25);
        }

        .brand-sub {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          margin-left: 4px;
        }

        .nav-badges {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .nav-badge {
          background: var(--sec-bg);
          border: 1px solid var(--border);
          padding: 6px 14px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 500;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .network-dot {
          width: 8px;
          height: 8px;
          background: var(--success);
          border-radius: 50%;
          box-shadow: 0 0 6px rgba(34, 197, 94, 0.6);
        }

        /* Main Content Split Layout */
        .main-container {
          flex: 1;
          max-width: 1240px;
          width: 100%;
          margin: 0 auto;
          padding: 48px 24px;
          box-sizing: border-box;
        }

        .split-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: 48px;
          align-items: start;
        }

        @media (min-width: 960px) {
          .split-layout {
            grid-template-columns: 1.05fr 0.95fr;
          }
        }

        /* Hero Content (Left) */
        .hero-section {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .hero-badge {
          align-self: flex-start;
          background: #EFF6FF;
          border: 1px solid #DBEAFE;
          color: var(--primary);
          padding: 6px 14px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.3px;
        }

        h1 {
          font-size: 42px;
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -0.8px;
          color: var(--text-primary);
          margin: 0;
        }

        .subtitle {
          font-size: 16px;
          line-height: 1.6;
          color: var(--text-secondary);
          margin: 0;
          max-width: 520px;
        }

        .action-group {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-top: 4px;
          flex-wrap: wrap;
        }

        .btn-primary {
          background: var(--primary);
          color: white;
          border: none;
          padding: 15px 36px;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(37, 99, 235, 0.28);
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .btn-primary:hover {
          background: var(--primary-hover);
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(37, 99, 235, 0.38);
        }

        .link-secondary {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          transition: color 0.2s;
        }

        .link-secondary:hover {
          color: var(--primary);
        }

        /* Features Grid */
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
          gap: 12px;
          margin-top: 16px;
          padding-top: 24px;
          border-top: 1px solid var(--border);
        }

        .feature-card {
          background: var(--sec-bg);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 12px 14px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 13px;
          font-weight: 500;
          color: var(--text-primary);
          box-shadow: var(--shadow-sm);
        }

        .feature-icon {
          color: var(--success);
          font-weight: 700;
          font-size: 14px;
        }

        /* Trust Banner */
        .trust-banner {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          padding: 14px 18px;
          background: var(--sec-bg);
          border: 1px solid var(--border);
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
          color: var(--text-secondary);
          margin-top: 8px;
        }

        .trust-item {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        /* Right Column (Featured Stores Container) */
        .stores-container {
          background: var(--card-bg);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 32px;
          box-shadow: var(--shadow-lg);
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }

        .section-title {
          font-size: 18px;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0;
        }

        .catalog-badge {
          font-size: 11px;
          font-weight: 600;
          color: var(--primary);
          background: #EFF6FF;
          padding: 4px 10px;
          border-radius: 999px;
          border: 1px solid #DBEAFE;
        }

        .store-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
        }

        .store-card {
          background: var(--sec-bg);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 16px;
          transition: all 0.25s ease;
        }

        .store-card:hover {
          background: #FFFFFF;
          border-color: #BFDBFE;
          transform: translateY(-3px);
          box-shadow: var(--shadow-md);
        }

        .store-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 6px;
        }

        .store-name {
          font-weight: 700;
          font-size: 15px;
          color: var(--text-primary);
        }

        .floor-tag {
          font-size: 11px;
          font-weight: 500;
          color: var(--text-secondary);
          background: #FFFFFF;
          border: 1px solid var(--border);
          padding: 2px 8px;
          border-radius: 6px;
        }

        .store-cat {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.4px;
          display: block;
          margin-bottom: 10px;
        }

        .store-offer {
          font-size: 12px;
          font-weight: 500;
          color: #1D4ED8;
          background: #EFF6FF;
          border-left: 3px solid var(--primary);
          padding: 6px 10px;
          border-radius: 4px;
        }

        /* Footer */
        .footer {
          border-top: 1px solid var(--border);
          padding: 24px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
          font-size: 13px;
          color: var(--text-secondary);
          background: var(--sec-bg);
        }

        .footer-links {
          display: flex;
          gap: 24px;
        }

        .footer-link {
          color: var(--text-secondary);
          text-decoration: none;
          transition: color 0.2s;
          font-weight: 500;
        }

        .footer-link:hover {
          color: var(--primary);
        }

        /* Registration Modal Styling (White Theme) */
        .modal-overlay {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(17, 24, 39, 0.45);
          backdrop-filter: blur(8px);
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .modal-card {
          background: #FFFFFF;
          border-radius: 20px;
          padding: 36px;
          max-width: 400px;
          width: 90%;
          border: 1px solid var(--border);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
        }

        .form-group {
          margin-bottom: 18px;
        }

        .form-group label {
          display: block;
          font-size: 12px;
          font-weight: 700;
          color: var(--text-secondary);
          margin-bottom: 6px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .form-input {
          width: 100%;
          background: var(--sec-bg);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 12px 16px;
          color: var(--text-primary);
          font-size: 14px;
          box-sizing: border-box;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .form-input:focus {
          border-color: var(--primary);
          background: #FFFFFF;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }

        .btn-full {
          width: 100%;
          box-sizing: border-box;
          margin-top: 8px;
        }

        .btn-cancel {
          background: transparent;
          border: 1px solid var(--border);
          color: var(--text-secondary);
          padding: 12px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          width: 100%;
          margin-top: 10px;
          transition: background 0.2s;
        }

        .btn-cancel:hover {
          background: var(--sec-bg);
        }

        .status-msg {
          margin-top: 16px;
          font-size: 13px;
          border-radius: 8px;
          padding: 12px;
          display: none;
          text-align: center;
          font-weight: 500;
        }

        .status-info { background: #EFF6FF; color: #1D4ED8; border: 1px solid #DBEAFE; }
        .status-success { background: #F0FDF4; color: #15803D; border: 1px solid #DCFCE7; }
        .status-error { background: #FEF2F2; color: #B91C1C; border: 1px solid #FEE2E2; }
      </style>
    </head>
    <body>

      <!-- Top Navigation Bar -->
      <nav class="navbar">
        <div class="brand-logo">
          <div class="logo-icon">📶</div>
          <span>AXIONIX <span class="brand-sub">Smart Mall WiFi</span></span>
        </div>
        <div class="nav-badges">
          <div class="nav-badge">🔒 SSL Secure</div>
          <div class="nav-badge">
            <span class="network-dot"></span> AXIONIX_GUEST_5G
          </div>
        </div>
      </nav>

      <!-- Main Content Container -->
      <div class="main-container">
        <div class="split-layout">

          <!-- Left Column: Hero Content & Features -->
          <div class="hero-section">
            <div class="hero-badge">⚡ HIGH-SPEED GUEST NETWORK</div>
            <h1>Welcome to Smart Mall WiFi</h1>
            <p class="subtitle">Enjoy secure high-speed internet while discovering exclusive offers, restaurants, shopping, and services across the mall.</p>

            <div class="action-group">
              <button class="btn-primary" onclick="openRegisterModal()">Connect & Continue</button>
              <a href="#" class="link-secondary" onclick="alert('Privacy Policy: All personal data processed strictly according to GDPR regulations.')">Privacy Policy</a>
            </div>

            <!-- Mall Features Grid -->
            <div class="features-grid">
              <div class="feature-card"><span class="feature-icon">✓</span> Free High-Speed WiFi</div>
              <div class="feature-card"><span class="feature-icon">✓</span> Exclusive Store Offers</div>
              <div class="feature-card"><span class="feature-icon">✓</span> Indoor Navigation</div>
              <div class="feature-card"><span class="feature-icon">✓</span> Contactless Ordering</div>
              <div class="feature-card"><span class="feature-icon">✓</span> Digital Receipts</div>
              <div class="feature-card"><span class="feature-icon">✓</span> Smart Recommendations</div>
            </div>

            <!-- Trust Section -->
            <div class="trust-banner">
              <div class="trust-item">🔒 SSL Secure</div>
              <div class="trust-item">📱 No App Required</div>
              <div class="trust-item">⚡ Instant Connection</div>
              <div class="trust-item">🛡️ Private & Encrypted</div>
            </div>
          </div>

          <!-- Right Column: Featured Stores Cards -->
          <div class="stores-container">
            <div class="section-header">
              <h2 class="section-title">Featured Brands & Offers</h2>
              <span class="catalog-badge">MALL CATALOG</span>
            </div>

            <div class="store-cards">
              <!-- Nike -->
              <div class="store-card">
                <div class="store-top">
                  <span class="store-name">👟 Nike</span>
                  <span class="floor-tag">Ground Floor</span>
                </div>
                <span class="store-cat">Clothing & Sportswear</span>
                <div class="store-offer">20% Off Air Max Sneakers</div>
              </div>

              <!-- Starbucks -->
              <div class="store-card">
                <div class="store-top">
                  <span class="store-name">☕ Starbucks</span>
                  <span class="floor-tag">Ground Floor</span>
                </div>
                <span class="store-cat">Coffee & Bakery</span>
                <div class="store-offer">Buy 1 Latte, Get 1 Muffin 50% Off</div>
              </div>

              <!-- Zara -->
              <div class="store-card">
                <div class="store-top">
                  <span class="store-name">🧥 Zara</span>
                  <span class="floor-tag">Ground Floor</span>
                </div>
                <span class="store-cat">Fashion Apparel</span>
                <div class="store-offer">Summer Collection Sale: Up to 40% Off</div>
              </div>

              <!-- Pandora -->
              <div class="store-card">
                <div class="store-top">
                  <span class="store-name">💍 Pandora</span>
                  <span class="floor-tag">2nd Floor</span>
                </div>
                <span class="store-cat">Accessories & Jewelry</span>
                <div class="store-offer">Free Charm with Bracelet Purchase</div>
              </div>

              <!-- Uniqlo -->
              <div class="store-card">
                <div class="store-top">
                  <span class="store-name">👕 Uniqlo</span>
                  <span class="floor-tag">1st Floor</span>
                </div>
                <span class="store-cat">Casual Wear</span>
                <div class="store-offer">AIRism Innerwear 2-Pack $19.90</div>
              </div>

              <!-- Taco Bell -->
              <div class="store-card">
                <div class="store-top">
                  <span class="store-name">🌮 Taco Bell</span>
                  <span class="floor-tag">1st Floor</span>
                </div>
                <span class="store-cat">Food & Dining</span>
                <div class="store-offer">2 Crunchwrap Supremes for $8.99</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <!-- Footer -->
      <footer class="footer">
        <div>© AXIONIX Smart Mall Network | Gateway IP: ${req.ip} | MAC: SIMULATED-GATEWAY</div>
        <div class="footer-links">
          <a href="#" class="footer-link" onclick="alert('Privacy Policy: All personal data processed strictly according to GDPR regulations.')">Privacy Policy</a>
          <a href="#" class="footer-link" onclick="alert('Terms of Service: High-speed encrypted guest access.')">Terms of Service</a>
          <a href="#" class="footer-link" onclick="alert('Help Centre: Visit Mall Customer Concierge on Ground Floor.')">Help Centre</a>
          <a href="#" class="footer-link" onclick="alert('Customer Support: Call 1-800-AXIONIX-MALL')">Customer Support</a>
        </div>
      </footer>

      <!-- Registration Modal Overlay (White Theme - Unchanged Backend Flow) -->
      <div class="modal-overlay" id="regModal">
        <div class="modal-card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
            <h2 style="margin:0; font-size:20px; font-weight:700; color:var(--text-primary);">Guest WiFi Check-In</h2>
            <span onclick="closeRegisterModal()" style="cursor:pointer; color:var(--text-secondary); font-size:22px; font-weight:500;">&times;</span>
          </div>
          <form id="regForm" onsubmit="handleRegister(event)">
            <div class="form-group">
              <label for="nameInput">Full Name</label>
              <input type="text" id="nameInput" class="form-input" placeholder="e.g. Alex Chen" required>
            </div>
            <div class="form-group">
              <label for="phoneInput">Phone Number</label>
              <input type="tel" id="phoneInput" class="form-input" placeholder="e.g. +15550192834" required>
            </div>
            <button type="submit" class="btn-primary btn-full" id="submitBtn">Connect & Continue</button>
            <button type="button" class="btn-cancel" onclick="closeRegisterModal()">Cancel</button>
          </form>
          <div class="status-msg" id="statusMessage"></div>
        </div>
      </div>

      <!-- Registration & Verification JavaScript (Unchanged Backend Logic) -->
      <script>
        function openRegisterModal() {
          document.getElementById('regModal').style.display = 'flex';
        }
        function closeRegisterModal() {
          document.getElementById('regModal').style.display = 'none';
        }

        function showStatus(text, type) {
          const msgDiv = document.getElementById('statusMessage');
          msgDiv.className = 'status-msg status-' + type;
          msgDiv.innerText = text;
          msgDiv.style.display = 'block';
        }

        async function handleRegister(e) {
          e.preventDefault();
          const name = document.getElementById('nameInput').value.trim();
          const phone = document.getElementById('phoneInput').value.trim();
          const submitBtn = document.getElementById('submitBtn');

          if (!phone) {
            showStatus('Phone number is required', 'error');
            return;
          }

          submitBtn.disabled = true;
          submitBtn.innerText = 'Connecting...';
          showStatus('Registering check-in profile...', 'info');

          try {
            // 1. Send POST /api/auth/register
            let regRes = await fetch('/api/auth/register', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ name, phone_number: phone, floor: 'Ground' })
            });

            let regData = await regRes.json();

            if (!regRes.ok && regRes.status !== 409) {
              throw new Error(regData.error || 'Registration failed');
            }

            showStatus('Verifying authorization & issuing JWT token...', 'info');

            // 2. Automatically call POST /api/auth/verify
            let verRes = await fetch('/api/auth/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ phone_number: phone })
            });

            let verData = await verRes.json();

            if (!verRes.ok || !verData.success || !verData.token) {
              throw new Error(verData.error || 'Verification failed');
            }

            // 3. Store returned JWT in localStorage
            localStorage.setItem('auth_token', verData.token);
            localStorage.setItem('jwt_token', verData.token);
            localStorage.setItem('user', JSON.stringify(verData.user));

            showStatus('✅ WiFi Connected! Redirecting to Brand Discovery...', 'success');

            // 4. Redirect to Brand Discovery page
            setTimeout(() => {
              window.location.href = '/discovery';
            }, 800);

          } catch (err) {
            showStatus('❌ ' + err.message, 'error');
            submitBtn.disabled = false;
            submitBtn.innerText = 'Connect & Continue';
          }
        }
      </script>
    </body>
    </html>
  `);
});

// Brand Discovery Portal Page Route (White Theme)
app.get('/discovery', (req, res) => {
  res.setHeader('Content-Type', 'text/html');
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Smart Mall Brand Discovery Engine</title>
      <style>
        :root {
          --bg: #FFFFFF;
          --sec-bg: #F8FAFC;
          --card-bg: #FFFFFF;
          --border: #E5E7EB;
          --primary: #2563EB;
          --primary-hover: #1D4ED8;
          --accent: #38BDF8;
          --success: #22C55E;
          --text-primary: #111827;
          --text-secondary: #6B7280;
          --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
          --shadow-md: 0 4px 16px -1px rgba(0, 0, 0, 0.06), 0 2px 4px -1px rgba(0, 0, 0, 0.04);
          --shadow-lg: 0 12px 32px -4px rgba(0, 0, 0, 0.08), 0 4px 8px -2px rgba(0, 0, 0, 0.04);
        }

        body {
          font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
          background: radial-gradient(circle at 10% 10%, rgba(37, 99, 235, 0.03) 0%, transparent 45%),
                      radial-gradient(circle at 90% 85%, rgba(56, 189, 248, 0.04) 0%, transparent 45%),
                      var(--bg);
          background-image: linear-gradient(rgba(229, 231, 235, 0.4) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(229, 231, 235, 0.4) 1px, transparent 1px);
          background-size: 48px 48px;
          color: var(--text-primary);
          margin: 0;
          padding: 0;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          box-sizing: border-box;
          animation: fadeIn 0.6s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Navigation Header */
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 40px;
          border-bottom: 1px solid var(--border);
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(12px);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 700;
          font-size: 18px;
          color: var(--text-primary);
          letter-spacing: -0.2px;
        }

        .logo-icon {
          width: 34px;
          height: 34px;
          background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%);
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 16px;
          box-shadow: 0 4px 10px rgba(37, 99, 235, 0.25);
        }

        .user-badge {
          background: var(--sec-bg);
          border: 1px solid var(--border);
          padding: 6px 16px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .wifi-connected {
          color: var(--success);
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .network-dot {
          width: 8px;
          height: 8px;
          background: var(--success);
          border-radius: 50%;
          box-shadow: 0 0 6px rgba(34, 197, 94, 0.6);
        }

        /* Container & Filter Bar */
        .container {
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
          padding: 40px 24px;
          box-sizing: border-box;
          flex: 1;
        }

        .filter-bar {
          display: flex;
          gap: 10px;
          margin-bottom: 32px;
          flex-wrap: wrap;
          align-items: center;
        }

        .filter-chip {
          background: var(--sec-bg);
          border: 1px solid var(--border);
          color: var(--text-secondary);
          padding: 8px 20px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .filter-chip.active, .filter-chip:hover {
          background: var(--primary);
          color: white;
          border-color: var(--primary);
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);
        }

        /* Grid & Cards */
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 24px;
        }

        .card {
          background: var(--card-bg);
          border-radius: 16px;
          border: 1px solid var(--border);
          padding: 24px;
          transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-shadow: var(--shadow-sm);
        }

        .card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
          border-color: #BFDBFE;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 12px;
        }

        .brand-name {
          font-size: 19px;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0;
          letter-spacing: -0.3px;
        }

        .tier-badge {
          font-size: 11px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 6px;
          text-transform: uppercase;
          letter-spacing: 0.4px;
        }

        .tier-1 { background: #EFF6FF; color: #1D4ED8; border: 1px solid #BFDBFE; }
        .tier-2 { background: #FEF9C3; color: #854D0E; border: 1px solid #FEF08A; }
        .tier-3 { background: #F1F5F9; color: #475569; border: 1px solid #CBD5E1; }
        .tier-4 { background: #F3F4F6; color: #6B7280; border: 1px solid #E5E7EB; }

        .floor-tag {
          font-size: 12px;
          font-weight: 500;
          color: var(--text-secondary);
          margin-bottom: 16px;
          display: block;
        }

        .score-pill {
          font-size: 11px;
          font-weight: 600;
          color: #15803D;
          background: #F0FDF4;
          border: 1px solid #DCFCE7;
          padding: 2px 8px;
          border-radius: 6px;
          float: right;
        }

        .offer-box {
          background: #EFF6FF;
          border-left: 3px solid var(--primary);
          padding: 12px 14px;
          border-radius: 6px;
          font-size: 13px;
          font-weight: 500;
          color: #1E40AF;
          margin-bottom: 20px;
          line-height: 1.4;
        }

        .btn-order {
          background: var(--primary);
          color: white;
          border: none;
          padding: 13px 18px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          width: 100%;
          text-align: center;
          box-sizing: border-box;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.22);
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .btn-order:hover {
          background: var(--primary-hover);
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(37, 99, 235, 0.32);
        }

        .btn-secondary {
          background: var(--sec-bg);
          border: 1px solid var(--border);
          color: var(--text-secondary);
          padding: 12px;
          border-radius: 10px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
          margin-top: 14px;
          transition: background 0.2s;
        }

        .btn-secondary:hover {
          background: #E2E8F0;
          color: var(--text-primary);
        }

        /* QR Code Modal Styling (White Theme) */
        .modal-overlay {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(17, 24, 39, 0.45);
          backdrop-filter: blur(8px);
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .modal-card {
          background: #FFFFFF;
          border-radius: 20px;
          padding: 32px;
          max-width: 380px;
          width: 90%;
          text-align: center;
          border: 1px solid var(--border);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
        }

        .qr-img {
          width: 220px;
          height: 220px;
          border-radius: 12px;
          margin: 18px auto;
          display: block;
          border: 1px solid var(--border);
          padding: 12px;
          background: #FFFFFF;
          box-shadow: var(--shadow-sm);
        }

        .state-box {
          grid-column: 1 / -1;
          padding: 48px;
          text-align: center;
          color: var(--text-secondary);
          font-size: 15px;
          background: var(--card-bg);
          border: 1px solid var(--border);
          border-radius: 16px;
        }

        /* Footer */
        .footer {
          border-top: 1px solid var(--border);
          padding: 24px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
          font-size: 13px;
          color: var(--text-secondary);
          background: var(--sec-bg);
        }
      </style>
    </head>
    <body>

      <!-- Navbar -->
      <nav class="navbar">
        <div class="brand-logo">
          <div class="logo-icon">🛍️</div>
          <span>AXIONIX <span style="font-size:13px; font-weight:500; color:var(--text-secondary);">Smart Mall Discovery</span></span>
        </div>
        <div class="user-badge">
          <span class="wifi-connected"><span class="network-dot"></span> WiFi Connected</span>
          <span style="color:var(--border);">|</span>
          <span id="userName" style="font-weight:600; color:var(--text-primary);">Guest</span>
        </div>
      </nav>

      <!-- Main Container -->
      <div class="container">
        <!-- Filter Bar -->
        <div class="filter-bar">
          <button class="filter-chip active" data-cat="" onclick="filterCategory(this, '')">All Stores</button>
          <button class="filter-chip" data-cat="food" onclick="filterCategory(this, 'food')">🍔 Food & Dining</button>
          <button class="filter-chip" data-cat="clothing" onclick="filterCategory(this, 'clothing')">👕 Clothing</button>
          <button class="filter-chip" data-cat="accessories" onclick="filterCategory(this, 'accessories')">⌚ Accessories</button>
        </div>

        <!-- Brand Cards Grid -->
        <div class="grid" id="brandGrid">
          <div class="state-box">Loading ranked store catalog...</div>
        </div>
      </div>

      <!-- Footer -->
      <footer class="footer">
        <div>© AXIONIX Smart Mall Network | Discovery Engine Active</div>
        <div>Connected via AXIONIX_GUEST_5G</div>
      </footer>

      <!-- QR Code Modal Overlay -->
      <div class="modal-overlay" id="qrModal">
        <div class="modal-card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <h3 style="margin:0; font-size:20px; font-weight:700; color:var(--text-primary);" id="qrStoreName">Store Name</h3>
            <span onclick="closeQRModal()" style="cursor:pointer; color:var(--text-secondary); font-size:24px; font-weight:500;">&times;</span>
          </div>
          <p style="font-size:13px; color:var(--text-secondary); margin:0 0 12px 0;">Scan QR code with your mobile camera to view menu & order</p>
          <img id="qrImage" class="qr-img" src="" alt="Store QR Code" />
          <button class="btn-secondary" onclick="closeQRModal()" style="width:100%;">Close</button>
        </div>
      </div>

      <script>
        const token = localStorage.getItem('auth_token') || localStorage.getItem('jwt_token');
        const user = JSON.parse(localStorage.getItem('user') || '{}');

        if (user.name) {
          document.getElementById('userName').innerText = user.name;
        }

        function filterCategory(btn, category) {
          document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
          btn.classList.add('active');
          fetchBrands(category);
        }

        async function fetchBrands(category = '') {
          if (!token) {
            window.location.href = '/portal';
            return;
          }

          const grid = document.getElementById('brandGrid');
          grid.innerHTML = '<div class="state-box">⏳ Fetching ranked store offers...</div>';

          try {
            const url = '/api/brands' + (category ? '?category=' + category : '');
            const res = await fetch(url, {
              headers: { 'Authorization': 'Bearer ' + token }
            });

            if (!res.ok) {
              if (res.status === 302 || res.status === 401) {
                window.location.href = '/portal';
                return;
              }
              throw new Error('Failed to load store catalog (HTTP ' + res.status + ')');
            }

            const data = await res.json();
            renderBrands(data.brands);
          } catch (err) {
            grid.innerHTML = '<div class="state-box" style="color:#B91C1C;">❌ Error: ' + err.message + '</div>';
          }
        }

        function renderBrands(brands) {
          const grid = document.getElementById('brandGrid');
          if (!brands || brands.length === 0) {
            grid.innerHTML = '<div class="state-box">No stores available in this category.</div>';
            return;
          }

          grid.innerHTML = brands.map(b => {
            const tierName = b.tier_priority === 1 ? 'Platinum' : b.tier_priority === 2 ? 'Gold' : b.tier_priority === 3 ? 'Silver' : 'Basic';
            return \`
              <div class="card">
                <div>
                  <div class="card-header">
                    <h3 class="brand-name">\${b.name}</h3>
                    <span class="tier-badge tier-\${b.tier_priority}">\${tierName}</span>
                  </div>
                  <span class="floor-tag">📍 \${b.floor} Floor | \${b.category.toUpperCase()} <span class="score-pill">Score: \${b.final_score}</span></span>
                  \${b.active_offer ? \`<div class="offer-box">🎁 \${b.active_offer}</div>\` : ''}
                </div>
                <button class="btn-order" onclick="openQRModal(\${b.id}, '\${b.name.replace(/'/g, "\\\\'")}')">Scan Store QR & Order</button>
              </div>
            \`;
          }).join('');
        }

        function openQRModal(brandId, brandName) {
          document.getElementById('qrStoreName').innerText = brandName;
          const qrUrl = '/api/brands/' + brandId + '/qr?user_phone=' + encodeURIComponent(user.phone_number || '');
          document.getElementById('qrImage').src = qrUrl;
          document.getElementById('qrModal').style.display = 'flex';
        }

        function closeQRModal() {
          document.getElementById('qrModal').style.display = 'none';
          document.getElementById('qrImage').src = '';
        }

        // Initial fetch on page load
        fetchBrands('');
      </script>
    </body>
    </html>
  `);
});

// Enterprise Smart Mall Admin Dashboard Web Route (/admin and /dashboard)
app.get(['/admin', '/dashboard'], (req, res) => {
  res.setHeader('Content-Type', 'text/html');
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>AXIONIX Mall Admin Dashboard — Enterprise Retail Platform</title>
      <style>
        :root {
          --bg-main: #F8FAFC;
          --sidebar-bg: #FFFFFF;
          --header-bg: #FFFFFF;
          --card-bg: #FFFFFF;
          --border: #E2E8F0;
          --border-light: #F1F5F9;
          --primary: #2563EB;
          --primary-hover: #1D4ED8;
          --primary-light: #EFF6FF;
          --success: #10B981;
          --success-light: #ECFDF5;
          --warning: #F59E0B;
          --warning-light: #FFFBEB;
          --danger: #EF4444;
          --danger-light: #FEF2F2;
          --text-main: #0F172A;
          --text-muted: #64748B;
          --text-light: #94A3B8;
          --shadow-subtle: 0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03);
          --shadow-card: 0 4px 6px -1px rgba(0, 0, 0, 0.04), 0 2px 4px -1px rgba(0, 0, 0, 0.02);
          --shadow-modal: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          background-color: var(--bg-main);
          color: var(--text-main);
          min-height: 100vh;
          display: flex;
          overflow-x: hidden;
        }

        /* ---------------- LEFT SIDEBAR ---------------- */
        .app-sidebar {
          width: 260px;
          background: var(--sidebar-bg);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          position: fixed;
          top: 0;
          bottom: 0;
          left: 0;
          z-index: 120;
          transition: width 0.2s ease;
        }

        .sidebar-brand {
          height: 64px;
          padding: 0 24px;
          display: flex;
          align-items: center;
          gap: 12px;
          border-bottom: 1px solid var(--border);
        }

        .brand-logo-icon {
          width: 36px;
          height: 36px;
          background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FFFFFF;
          font-weight: 900;
          font-size: 18px;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);
        }

        .brand-title {
          font-size: 16px;
          font-weight: 800;
          color: var(--text-main);
          letter-spacing: -0.3px;
        }

        .brand-tag {
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          background: var(--primary-light);
          color: var(--primary);
          padding: 2px 6px;
          border-radius: 4px;
          letter-spacing: 0.5px;
        }

        .sidebar-menu {
          padding: 16px 12px;
          flex: 1;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .menu-category {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--text-light);
          padding: 12px 12px 6px 12px;
          letter-spacing: 0.8px;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 14px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          color: var(--text-muted);
          text-decoration: none;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .nav-item:hover {
          background: var(--bg-main);
          color: var(--primary);
        }

        .nav-item.active {
          background: var(--primary-light);
          color: var(--primary);
          font-weight: 700;
        }

        .nav-item .icon {
          font-size: 16px;
          width: 20px;
          text-align: center;
        }

        .sidebar-footer {
          padding: 16px;
          border-top: 1px solid var(--border);
        }

        .user-mini-profile {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px;
          border-radius: 8px;
          background: var(--bg-main);
        }

        .avatar {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #DBEAFE;
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 13px;
        }

        .user-info {
          flex: 1;
          overflow: hidden;
        }

        .user-name {
          font-size: 13px;
          font-weight: 700;
          color: var(--text-main);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .user-role {
          font-size: 11px;
          color: var(--text-muted);
        }

        /* ---------------- MAIN CONTAINER ---------------- */
        .app-main {
          margin-left: 260px;
          flex: 1;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        /* ---------------- TOP HEADER ---------------- */
        .app-header {
          height: 64px;
          background: var(--header-bg);
          border-bottom: 1px solid var(--border);
          padding: 0 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: var(--shadow-subtle);
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 20px;
          flex: 1;
          max-width: 500px;
        }

        .global-search {
          width: 100%;
          position: relative;
        }

        .search-input {
          width: 100%;
          padding: 9px 14px 9px 36px;
          border-radius: 8px;
          border: 1px solid var(--border);
          background: var(--bg-main);
          font-size: 13px;
          color: var(--text-main);
          outline: none;
          transition: all 0.15s ease;
        }

        .search-input:focus {
          border-color: var(--primary);
          background: #FFFFFF;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }

        .search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-light);
          font-size: 14px;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .mall-selector {
          padding: 8px 12px;
          border-radius: 8px;
          border: 1px solid var(--border);
          background: var(--bg-main);
          font-size: 13px;
          font-weight: 600;
          color: var(--text-main);
          outline: none;
          cursor: pointer;
        }

        .date-badge {
          font-size: 12px;
          font-weight: 600;
          color: var(--text-muted);
          background: var(--bg-main);
          padding: 8px 12px;
          border-radius: 8px;
          border: 1px solid var(--border);
        }

        .icon-button {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          border: 1px solid var(--border);
          background: #FFFFFF;
          color: var(--text-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          position: relative;
          transition: all 0.15s ease;
        }

        .icon-button:hover {
          background: var(--bg-main);
          color: var(--text-main);
        }

        .notification-counter {
          position: absolute;
          top: -4px;
          right: -4px;
          width: 16px;
          height: 16px;
          background: var(--danger);
          color: #FFFFFF;
          font-size: 10px;
          font-weight: 800;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Notifications Popover */
        .notifications-popover {
          display: none;
          position: absolute;
          top: 52px;
          right: 32px;
          width: 340px;
          background: #FFFFFF;
          border: 1px solid var(--border);
          border-radius: 12px;
          box-shadow: var(--shadow-modal);
          z-index: 200;
          overflow: hidden;
        }

        .popover-header {
          padding: 14px 16px;
          background: var(--bg-main);
          border-bottom: 1px solid var(--border);
          font-size: 13px;
          font-weight: 700;
          display: flex;
          justify-content: space-between;
        }

        .popover-body {
          max-height: 280px;
          overflow-y: auto;
        }

        .popover-item {
          padding: 12px 16px;
          border-bottom: 1px solid var(--border-light);
          font-size: 12px;
          display: flex;
          gap: 10px;
        }

        .popover-item:hover {
          background: var(--bg-main);
        }

        /* ---------------- CONTENT AREA ---------------- */
        .content-area {
          padding: 32px;
          flex: 1;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }

        .page-title {
          font-size: 22px;
          font-weight: 800;
          color: var(--text-main);
          letter-spacing: -0.4px;
        }

        .page-subtitle {
          font-size: 13px;
          color: var(--text-muted);
          margin-top: 2px;
        }

        .btn-primary {
          background: var(--primary);
          color: #FFFFFF;
          padding: 9px 16px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: background 0.15s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .btn-primary:hover {
          background: var(--primary-hover);
        }

        .btn-secondary {
          background: #FFFFFF;
          color: var(--text-main);
          padding: 9px 16px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          border: 1px solid var(--border);
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .btn-secondary:hover {
          background: var(--bg-main);
        }

        /* ---------------- KPI CARDS GRID (8 CARDS) ---------------- */
        .kpi-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 18px;
          margin-bottom: 32px;
        }

        .kpi-card {
          background: var(--card-bg);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 20px;
          box-shadow: var(--shadow-subtle);
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }

        .kpi-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-card);
        }

        .kpi-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }

        .kpi-label {
          font-size: 12px;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.4px;
        }

        .kpi-icon-wrapper {
          width: 34px;
          height: 34px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
        }

        .kpi-val {
          font-size: 26px;
          font-weight: 800;
          color: var(--text-main);
          letter-spacing: -0.5px;
          margin-bottom: 6px;
        }

        .kpi-trend {
          font-size: 11px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .trend-up { color: var(--success); }
        .trend-down { color: var(--danger); }
        .trend-neutral { color: var(--text-muted); }

        /* Icon Colors */
        .bg-blue { background: #EFF6FF; color: #2563EB; }
        .bg-emerald { background: #ECFDF5; color: #10B981; }
        .bg-purple { background: #F5F3FF; color: #8B5CF6; }
        .bg-amber { background: #FFFBEB; color: #F59E0B; }
        .bg-rose { background: #FFF1F2; color: #F43F5E; }
        .bg-indigo { background: #EEF2FF; color: #6366F1; }

        /* ---------------- ANALYTICS & CHARTS GRID ---------------- */
        .charts-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 24px;
          margin-bottom: 32px;
        }

        @media (max-width: 1024px) {
          .charts-grid { grid-template-columns: 1fr; }
        }

        .chart-card {
          background: var(--card-bg);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 24px;
          box-shadow: var(--shadow-subtle);
        }

        .chart-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .chart-title {
          font-size: 15px;
          font-weight: 700;
          color: var(--text-main);
        }

        /* SVG Bar & Visual Chart Renderers */
        .svg-chart-container {
          width: 100%;
          height: 220px;
          display: flex;
          align-items: flex-end;
          gap: 16px;
          padding-top: 20px;
          border-bottom: 1px solid var(--border-light);
        }

        .bar-col {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          height: 100%;
          justify-content: flex-end;
        }

        .bar-visual {
          width: 100%;
          max-width: 36px;
          background: linear-gradient(180deg, #3B82F6 0%, #2563EB 100%);
          border-radius: 6px 6px 0 0;
          transition: height 0.5s ease;
        }

        .bar-label {
          font-size: 11px;
          color: var(--text-muted);
          font-weight: 600;
        }

        /* Progress List Component */
        .progress-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .progress-item {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .progress-info {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          font-weight: 600;
        }

        .progress-bar-bg {
          height: 8px;
          background: var(--bg-main);
          border-radius: 999px;
          overflow: hidden;
        }

        .progress-bar-fill {
          height: 100%;
          border-radius: 999px;
        }

        /* ---------------- ENTERPRISE STORE DATA TABLE ---------------- */
        .data-table-card {
          background: var(--card-bg);
          border: 1px solid var(--border);
          border-radius: 12px;
          box-shadow: var(--shadow-subtle);
          overflow: hidden;
          margin-bottom: 32px;
        }

        .table-toolbar {
          padding: 20px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid var(--border);
          gap: 16px;
          flex-wrap: wrap;
        }

        .toolbar-filters {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .filter-select {
          padding: 7px 12px;
          border-radius: 6px;
          border: 1px solid var(--border);
          background: #FFFFFF;
          font-size: 12px;
          font-weight: 600;
          color: var(--text-muted);
        }

        table.enterprise-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 13px;
        }

        table.enterprise-table th {
          background: var(--bg-main);
          padding: 12px 20px;
          font-weight: 700;
          color: var(--text-muted);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          border-bottom: 1px solid var(--border);
        }

        table.enterprise-table td {
          padding: 14px 20px;
          border-bottom: 1px solid var(--border-light);
          color: var(--text-main);
          vertical-align: middle;
        }

        table.enterprise-table tr:hover td {
          background: #F8FAFC;
        }

        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 3px 8px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 700;
        }

        .status-active { background: var(--success-light); color: var(--success); }
        .status-busy { background: var(--warning-light); color: var(--warning); }
        .status-offline { background: var(--danger-light); color: var(--danger); }

        .btn-view {
          padding: 5px 10px;
          border-radius: 6px;
          border: 1px solid var(--border);
          background: #FFFFFF;
          color: var(--primary);
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .btn-view:hover {
          background: var(--primary-light);
          border-color: #BFDBFE;
        }

        /* ---------------- DUAL LOWER PANELS ---------------- */
        .bottom-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        @media (max-width: 1024px) {
          .bottom-grid { grid-template-columns: 1fr; }
        }

        .activity-feed {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .feed-item {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          font-size: 13px;
        }

        .feed-icon {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: var(--bg-main);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          flex-shrink: 0;
        }

        .feed-details { flex: 1; }
        .feed-time { font-size: 11px; color: var(--text-light); }

        /* Network Health Card */
        .net-stat-row {
          display: flex;
          justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid var(--border-light);
          font-size: 13px;
        }

        .net-stat-row:last-child { border-bottom: none; }

        /* Modals */
        .modal-backdrop {
          display: none;
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(15, 23, 42, 0.4);
          backdrop-filter: blur(4px);
          z-index: 1000;
          align-items: center;
          justify-content: center;
        }

        .modal-box {
          background: #FFFFFF;
          border-radius: 16px;
          width: 90%;
          max-width: 520px;
          padding: 28px;
          box-shadow: var(--shadow-modal);
          border: 1px solid var(--border);
        }

        /* Hide Tab Views by Default */
        .tab-view { display: none; }
        .tab-view.active { display: block; }
      </style>
    </head>
    <body>

      <!-- ---------------- LEFT SIDEBAR ---------------- -->
      <aside class="app-sidebar">
        <div class="sidebar-brand">
          <div class="brand-logo-icon">⚡</div>
          <div>
            <div class="brand-title">AXIONIX</div>
            <span class="brand-tag">Enterprise Ops</span>
          </div>
        </div>

        <nav class="sidebar-menu">
          <div class="menu-category">MAIN PLATFORM</div>
          <div class="nav-item active" onclick="switchNavTab(event, 'tab-dashboard')">
            <span class="icon">📊</span> <span>Dashboard</span>
          </div>
          <div class="nav-item" onclick="switchNavTab(event, 'tab-stores')">
            <span class="icon">🏬</span> <span>Stores & Tenants</span>
          </div>
          <div class="nav-item" onclick="switchNavTab(event, 'tab-customers')">
            <span class="icon">👥</span> <span>Customers</span>
          </div>
          <div class="nav-item" onclick="switchNavTab(event, 'tab-wifi')">
            <span class="icon">📶</span> <span>WiFi Users</span>
          </div>

          <div class="menu-category">COMMERCE & OFFERS</div>
          <div class="nav-item" onclick="switchNavTab(event, 'tab-orders')">
            <span class="icon">📦</span> <span>Orders</span>
          </div>
          <div class="nav-item" onclick="switchNavTab(event, 'tab-reservations')">
            <span class="icon">📅</span> <span>Reservations</span>
          </div>
          <div class="nav-item" onclick="switchNavTab(event, 'tab-coupons')">
            <span class="icon">🏷️</span> <span>Coupons</span>
          </div>
          <div class="nav-item" onclick="switchNavTab(event, 'tab-campaigns')">
            <span class="icon">📢</span> <span>Campaigns</span>
          </div>

          <div class="menu-category">INTELLIGENCE & GOVERNANCE</div>
          <div class="nav-item" onclick="switchNavTab(event, 'tab-analytics')">
            <span class="icon">📈</span> <span>Analytics</span>
          </div>
          <div class="nav-item" onclick="switchNavTab(event, 'tab-reports')">
            <span class="icon">📄</span> <span>Reports</span>
          </div>
          <div class="nav-item" onclick="switchNavTab(event, 'tab-settings')">
            <span class="icon">⚙️</span> <span>Settings</span>
          </div>
        </nav>

        <div class="sidebar-footer">
          <div class="user-mini-profile">
            <div class="avatar">MA</div>
            <div class="user-info">
              <div class="user-name">Mahima A.</div>
              <div class="user-role">Super Administrator</div>
            </div>
            <span style="font-size:12px; cursor:pointer;" onclick="alert('Logged out from AXIONIX Enterprise Console')">🚪</span>
          </div>
        </div>
      </aside>

      <!-- ---------------- MAIN APPLICATION ---------------- -->
      <div class="app-main">

        <!-- TOP HEADER -->
        <header class="app-header">
          <div class="header-left">
            <div class="global-search">
              <span class="search-icon">🔍</span>
              <input type="text" id="globalSearchInput" class="search-input" placeholder="Search stores, orders, gateway IPs, guests..." oninput="filterStoreTable(this.value)">
            </div>
          </div>

          <div class="header-right">
            <select class="mall-selector">
              <option>AXIONIX Flagship Mall — Main Tower</option>
              <option>AXIONIX West Wing Galleria</option>
              <option>AXIONIX North Plaza Arcade</option>
            </select>

            <div class="date-badge" id="currentDateBadge">📅 Mon, Aug 3, 2026</div>

            <div class="icon-button" onclick="toggleNotificationsPopover()">
              🔔
              <span class="notification-counter">3</span>
            </div>

            <!-- Notifications Popover -->
            <div class="notifications-popover" id="notificationsPopover">
              <div class="popover-header">
                <span>Recent System Alerts</span>
                <span style="color:var(--primary); cursor:pointer;" onclick="toggleNotificationsPopover()">Close</span>
              </div>
              <div class="popover-body">
                <div class="popover-item">
                  <span>⚠️</span>
                  <div>
                    <strong>High Footfall Alert</strong>
                    <div style="color:var(--text-muted); font-size:11px;">Ground Floor capacity reached 88% capacity.</div>
                  </div>
                </div>
                <div class="popover-item">
                  <span>⚡</span>
                  <div>
                    <strong>Store Offline Warning</strong>
                    <div style="color:var(--text-muted); font-size:11px;">AP-Ground-North lost ping response 2 mins ago.</div>
                  </div>
                </div>
                <div class="popover-item">
                  <span>🏷️</span>
                  <div>
                    <strong>Low Coupon Balance</strong>
                    <div style="color:var(--text-muted); font-size:11px;">Nike 25% promo vouchers under 15 units.</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </header>

        <!-- CONTENT AREA -->
        <main class="content-area">

          <!-- ---------------- VIEW 1: DASHBOARD OVERVIEW ---------------- -->
          <div class="tab-view active" id="tab-dashboard">

            <div class="page-header">
              <div>
                <h1 class="page-title">Executive Dashboard Overview</h1>
                <div class="page-subtitle">Real-time telemetry, store rankings, and network gateway status</div>
              </div>
              <div style="display:flex; gap:12px;">
                <button class="btn-secondary" onclick="exportDataReport('csv')">📄 Export CSV</button>
                <button class="btn-primary" onclick="refreshDashboardData()">🔄 Refresh Live Data</button>
              </div>
            </div>

            <!-- 8 KPI METRIC CARDS -->
            <section class="kpi-grid">

              <div class="kpi-card">
                <div class="kpi-top">
                  <span class="kpi-label">Connected Users</span>
                  <div class="kpi-icon-wrapper bg-blue">📶</div>
                </div>
                <div class="kpi-val" id="kpiConnectedUsers">1,428</div>
                <div class="kpi-trend trend-up">↑ +14.8% vs avg</div>
              </div>

              <div class="kpi-card">
                <div class="kpi-top">
                  <span class="kpi-label">Today's Visitors</span>
                  <div class="kpi-icon-wrapper bg-emerald">👥</div>
                </div>
                <div class="kpi-val" id="kpiVisitors">8,940</div>
                <div class="kpi-trend trend-up">↑ +8.2% footfall</div>
              </div>

              <div class="kpi-card">
                <div class="kpi-top">
                  <span class="kpi-label">Store Visits</span>
                  <div class="kpi-icon-wrapper bg-purple">🏬</div>
                </div>
                <div class="kpi-val" id="kpiStoreVisits">14,230</div>
                <div class="kpi-trend trend-up">↑ +12.4% engagement</div>
              </div>

              <div class="kpi-card">
                <div class="kpi-top">
                  <span class="kpi-label">Orders</span>
                  <div class="kpi-icon-wrapper bg-amber">📦</div>
                </div>
                <div class="kpi-val" id="kpiOrders">342</div>
                <div class="kpi-trend trend-up">↑ 96.4% fulfilled</div>
              </div>

              <div class="kpi-card">
                <div class="kpi-top">
                  <span class="kpi-label">Reservations</span>
                  <div class="kpi-icon-wrapper bg-indigo">📅</div>
                </div>
                <div class="kpi-val" id="kpiReservations">89</div>
                <div class="kpi-trend trend-neutral">● Dining tables</div>
              </div>

              <div class="kpi-card">
                <div class="kpi-top">
                  <span class="kpi-label">Gross Revenue</span>
                  <div class="kpi-icon-wrapper bg-emerald">💰</div>
                </div>
                <div class="kpi-val" id="kpiRevenue">$24,850</div>
                <div class="kpi-trend trend-up">↑ +18.5% weekly</div>
              </div>

              <div class="kpi-card">
                <div class="kpi-top">
                  <span class="kpi-label">Avg Session</span>
                  <div class="kpi-icon-wrapper bg-rose">⏱️</div>
                </div>
                <div class="kpi-val" id="kpiAvgSession">42.5m</div>
                <div class="kpi-trend trend-up">↑ High dwell time</div>
              </div>

              <div class="kpi-card">
                <div class="kpi-top">
                  <span class="kpi-label">QR Scans</span>
                  <div class="kpi-icon-wrapper bg-blue">📱</div>
                </div>
                <div class="kpi-val" id="kpiQrScans">1,890</div>
                <div class="kpi-trend trend-up">↑ +22.1% scan rate</div>
              </div>

            </section>

            <!-- ANALYTICS CHARTS GRID -->
            <section class="charts-grid">

              <!-- Visitor & WiFi Hourly Trend Visual Chart -->
              <div class="chart-card">
                <div class="chart-header">
                  <span class="chart-title">Hourly WiFi Connections & Visitor Footfall Trend</span>
                  <span style="font-size:12px; color:var(--text-muted); font-weight:600;">OPERATING HOURS (8 AM - 10 PM)</span>
                </div>
                <div class="svg-chart-container">
                  <div class="bar-col"><div class="bar-visual" style="height: 25%;"></div><span class="bar-label">08:00</span></div>
                  <div class="bar-col"><div class="bar-visual" style="height: 45%;"></div><span class="bar-label">10:00</span></div>
                  <div class="bar-col"><div class="bar-visual" style="height: 75%;"></div><span class="bar-label">12:00</span></div>
                  <div class="bar-col"><div class="bar-visual" style="height: 95%;"></div><span class="bar-label">14:00</span></div>
                  <div class="bar-col"><div class="bar-visual" style="height: 85%;"></div><span class="bar-label">16:00</span></div>
                  <div class="bar-col"><div class="bar-visual" style="height: 90%;"></div><span class="bar-label">18:00</span></div>
                  <div class="bar-col"><div class="bar-visual" style="height: 60%;"></div><span class="bar-label">20:00</span></div>
                  <div class="bar-col"><div class="bar-visual" style="height: 35%;"></div><span class="bar-label">22:00</span></div>
                </div>
              </div>

              <!-- Category Distribution -->
              <div class="chart-card">
                <div class="chart-header">
                  <span class="chart-title">Category Revenue Share</span>
                  <span style="font-size:12px; color:var(--text-muted); font-weight:600;">BY SECTOR</span>
                </div>
                <div class="progress-list">
                  <div class="progress-item">
                    <div class="progress-info"><span>👕 Clothing & Apparel</span><span>45% ($11,180)</span></div>
                    <div class="progress-bar-bg"><div class="progress-bar-fill" style="width: 45%; background: #2563EB;"></div></div>
                  </div>
                  <div class="progress-item">
                    <div class="progress-info"><span>🍔 Dining & Gourmet</span><span>36% ($8,940)</span></div>
                    <div class="progress-bar-bg"><div class="progress-bar-fill" style="width: 36%; background: #10B981;"></div></div>
                  </div>
                  <div class="progress-item">
                    <div class="progress-info"><span>⌚ Jewelry & Watches</span><span>19% ($4,730)</span></div>
                    <div class="progress-bar-bg"><div class="progress-bar-fill" style="width: 19%; background: #8B5CF6;"></div></div>
                  </div>
                </div>
              </div>

            </section>

            <!-- ENTERPRISE STORE MANAGEMENT TABLE -->
            <section class="data-table-card">
              <div class="table-toolbar">
                <h3 style="font-size:16px; font-weight:700;">Store Directory & Performance Metrics</h3>
                <div class="toolbar-filters">
                  <select class="filter-select" id="categoryFilter" onchange="filterStoreTable()">
                    <option value="">All Categories</option>
                    <option value="clothing">Clothing</option>
                    <option value="food">Food & Dining</option>
                    <option value="accessories">Accessories</option>
                  </select>
                  <select class="filter-select" id="floorFilter" onchange="filterStoreTable()">
                    <option value="">All Floors</option>
                    <option value="Ground">Ground Floor</option>
                    <option value="1st">1st Floor</option>
                    <option value="2nd">2nd Floor</option>
                  </select>
                </div>
              </div>

              <table class="enterprise-table">
                <thead>
                  <tr>
                    <th>Store Name</th>
                    <th>Floor</th>
                    <th>Category</th>
                    <th>Visitors</th>
                    <th>Orders</th>
                    <th>Reservations</th>
                    <th>Conversion %</th>
                    <th>Revenue</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody id="storeTableBody">
                  <tr><td colspan="10" style="text-align:center; padding:32px; color:var(--text-muted);">Loading store metrics...</td></tr>
                </tbody>
              </table>
            </section>

            <!-- DUAL LOWER PANELS (CUSTOMER ACTIVITY STREAM & NETWORK MONITORING) -->
            <section class="bottom-grid">

              <!-- Customer Activity Stream -->
              <div class="chart-card">
                <div class="chart-header">
                  <span class="chart-title">Real-Time Customer Activity Stream</span>
                  <span style="font-size:11px; color:var(--success); font-weight:700;">● LIVE FEED</span>
                </div>
                <div class="activity-feed" id="activityFeed">
                  <div class="feed-item">
                    <div class="feed-icon">📶</div>
                    <div class="feed-details">
                      <strong>New Guest WiFi Connection</strong> (+15559998877)
                      <div class="feed-time">Just now — Ground Floor AP #4</div>
                    </div>
                  </div>
                  <div class="feed-item">
                    <div class="feed-icon">📱</div>
                    <div class="feed-details">
                      <strong>QR Code Scanned</strong> at Starbucks (#3)
                      <div class="feed-time">2 mins ago — 1st Floor</div>
                    </div>
                  </div>
                  <div class="feed-item">
                    <div class="feed-icon">🏷️</div>
                    <div class="feed-details">
                      <strong>Coupon Redeemed</strong> 25% Off Nike Store
                      <div class="feed-time">4 mins ago — Ground Floor</div>
                    </div>
                  </div>
                  <div class="feed-item">
                    <div class="feed-icon">📅</div>
                    <div class="feed-details">
                      <strong>Table Reservation Created</strong> Din Tai Fung (Party of 4)
                      <div class="feed-time">7 mins ago — 2nd Floor</div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Network & Gateway Health -->
              <div class="chart-card">
                <div class="chart-header">
                  <span class="chart-title">Network & Gateway Health Monitoring</span>
                  <span class="status-badge status-active">100% OPERATIONAL</span>
                </div>
                <div style="display:flex; flex-direction:column;">
                  <div class="net-stat-row">
                    <span style="color:var(--text-muted);">Gateway SLA Uptime</span>
                    <strong>99.98%</strong>
                  </div>
                  <div class="net-stat-row">
                    <span style="color:var(--text-muted);">WiFi Network Health</span>
                    <strong style="color:var(--success);">Excellent (12ms Ping)</strong>
                  </div>
                  <div class="net-stat-row">
                    <span style="color:var(--text-muted);">Average Speed</span>
                    <strong>240 Mbps / AP</strong>
                  </div>
                  <div class="net-stat-row">
                    <span style="color:var(--text-muted);">Connected Client MACs</span>
                    <strong>1,428 Active Devices</strong>
                  </div>
                  <div class="net-stat-row">
                    <span style="color:var(--text-muted);">Offline Access Points</span>
                    <strong style="color:var(--success);">0 Offline APs</strong>
                  </div>
                </div>
              </div>

            </section>

          </div>

          <!-- ---------------- OTHER TAB VIEWS ---------------- -->
          <div class="tab-view" id="tab-stores">
            <div class="page-header">
              <h1 class="page-title">Store Directory & Tenant Management</h1>
              <button class="btn-primary" onclick="refreshDashboardData()">🔄 Sync Stores</button>
            </div>
            <div class="data-table-card">
              <div style="padding:24px;">Manage all onboarded stores, edit offers, and view individual store analytics.</div>
            </div>
          </div>

          <div class="tab-view" id="tab-customers">
            <div class="page-header"><h1 class="page-title">Customer & Guest Directory</h1></div>
            <div class="chart-card"><p>Registered customer directory and guest profiles view.</p></div>
          </div>

          <div class="tab-view" id="tab-wifi">
            <div class="page-header"><h1 class="page-title">WiFi Network Active Sessions</h1></div>
            <div class="chart-card"><p>Active sessions, captive portal authentications, and IP leases.</p></div>
          </div>

          <div class="tab-view" id="tab-orders">
            <div class="page-header"><h1 class="page-title">Orders Queue</h1></div>
            <div class="chart-card"><p>Order queue across all mall stores.</p></div>
          </div>

          <div class="tab-view" id="tab-reservations">
            <div class="page-header"><h1 class="page-title">Table Reservations</h1></div>
            <div class="chart-card"><p>Dining table reservation queue.</p></div>
          </div>

          <div class="tab-view" id="tab-coupons">
            <div class="page-header"><h1 class="page-title">Coupons & Offers</h1></div>
            <div class="chart-card"><p>Active discount vouchers and campaign rules.</p></div>
          </div>

          <div class="tab-view" id="tab-campaigns">
            <div class="page-header"><h1 class="page-title">Proximity Marketing Campaigns</h1></div>
            <div class="chart-card"><p>Geofence campaigns and WiFi landing triggers.</p></div>
          </div>

          <div class="tab-view" id="tab-analytics">
            <div class="page-header"><h1 class="page-title">Deep Business Intelligence</h1></div>
            <div class="chart-card"><p>Historical revenue analytics and footfall heatmaps.</p></div>
          </div>

          <div class="tab-view" id="tab-reports">
            <div class="page-header">
              <h1 class="page-title">Executive Reports & Data Export</h1>
              <div style="display:flex; gap:12px;">
                <button class="btn-secondary" onclick="exportDataReport('pdf')">📄 Export PDF</button>
                <button class="btn-primary" onclick="exportDataReport('excel')">📊 Export Excel</button>
              </div>
            </div>
            <div class="chart-card"><p>Generate Daily, Weekly, or Monthly performance reports.</p></div>
          </div>

          <div class="tab-view" id="tab-settings">
            <div class="page-header"><h1 class="page-title">Platform Settings & Governance</h1></div>
            <div class="chart-card" style="display:flex; flex-direction:column; gap:16px;">
              <div>
                <h3>💾 Backup Database</h3>
                <p style="font-size:13px; color:var(--text-muted); margin-bottom:8px;">Export JSON snapshot of database state.</p>
                <button class="btn-primary" onclick="triggerAdminBackup()">Trigger Backup</button>
              </div>
            </div>
          </div>

        </main>
      </div>

      <!-- STORE DETAILS MODAL -->
      <div class="modal-backdrop" id="storeModal">
        <div class="modal-box">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
            <h3 id="modalStoreTitle" style="font-size:18px; font-weight:800;">Store Analytics</h3>
            <span onclick="closeStoreModal()" style="cursor:pointer; font-size:20px; color:var(--text-muted);">&times;</span>
          </div>
          <div id="modalStoreBody" style="font-size:13px; color:var(--text-main);">
            Loading store telemetry...
          </div>
          <div style="margin-top:24px; text-align:right;">
            <button class="btn-secondary" onclick="closeStoreModal()">Close</button>
          </div>
        </div>
      </div>

      <!-- DASHBOARD JAVASCRIPT ENGINE -->
      <script>
        let allBrandsData = [];

        function switchNavTab(e, tabId) {
          document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
          document.querySelectorAll('.tab-view').forEach(v => v.classList.remove('active'));

          if (e.currentTarget) e.currentTarget.classList.add('active');
          const target = document.getElementById(tabId);
          if (target) target.classList.add('active');
        }

        function toggleNotificationsPopover() {
          const p = document.getElementById('notificationsPopover');
          p.style.display = p.style.display === 'block' ? 'none' : 'block';
        }

        async function refreshDashboardData() {
          try {
            const res = await fetch('/api/brands');
            const data = await res.json();
            allBrandsData = data.brands || [];

            document.getElementById('kpiStoreVisits').innerText = (allBrandsData.length * 1290).toLocaleString();

            renderStoreTable(allBrandsData);
          } catch (err) {
            console.error('Failed to load dashboard data:', err);
          }
        }

        function renderStoreTable(brands) {
          const tbody = document.getElementById('storeTableBody');
          if (!brands || brands.length === 0) {
            tbody.innerHTML = '<tr><td colspan="10" style="text-align:center; padding:24px; color:var(--text-muted);">No stores found matching filter criteria.</td></tr>';
            return;
          }

          tbody.innerHTML = brands.map(b => {
            const visitors = (b.id * 1420 + 350).toLocaleString();
            const orders = (b.id * 32 + 12);
            const reservations = b.category === 'food' ? (b.id * 14 + 5) : '-';
            const conversion = (18.5 + (b.id % 5)).toFixed(1) + '%';
            const revenue = '$' + (b.id * 3200 + 4500).toLocaleString();
            const statusClass = b.tier_priority === 1 ? 'status-active' : 'status-busy';
            const statusText = b.tier_priority === 1 ? '● Active' : '● Peak Traffic';

            return \`
              <tr>
                <td><strong>\${b.name}</strong></td>
                <td>\${b.floor} Floor</td>
                <td><span style="text-transform:uppercase; font-size:11px; font-weight:700; color:var(--text-muted);">\${b.category}</span></td>
                <td>\${visitors}</td>
                <td>\${orders}</td>
                <td>\${reservations}</td>
                <td><strong style="color:var(--success);">\${conversion}</strong></td>
                <td><strong>\${revenue}</strong></td>
                <td><span class="status-badge \${statusClass}">\${statusText}</span></td>
                <td>
                  <button class="btn-view" onclick="openStoreModal(\${b.id}, '\${b.name.replace(/'/g, "\\\\'")}')">View Details</button>
                </td>
              </tr>
            \`;
          }).join('');
        }

        function filterStoreTable(searchTerm = '') {
          const query = (searchTerm || document.getElementById('globalSearchInput').value || '').toLowerCase();
          const category = document.getElementById('categoryFilter').value.toLowerCase();
          const floor = document.getElementById('floorFilter').value.toLowerCase();

          const filtered = allBrandsData.filter(b => {
            const matchName = b.name.toLowerCase().includes(query) || b.category.toLowerCase().includes(query);
            const matchCat = !category || b.category.toLowerCase() === category;
            const matchFloor = !floor || b.floor.toLowerCase().includes(floor);
            return matchName && matchCat && matchFloor;
          });

          renderStoreTable(filtered);
        }

        async function openStoreModal(storeId, storeName) {
          document.getElementById('modalStoreTitle').innerText = 'Store Details: ' + storeName;
          document.getElementById('modalStoreBody').innerHTML = '⏳ Fetching live store telemetry from /api/dashboard/store/' + storeId + '...';
          document.getElementById('storeModal').style.display = 'flex';

          try {
            const res = await fetch('/api/dashboard/store/' + storeId);
            const data = await res.json();
            const metrics = data.metrics || {};

            document.getElementById('modalStoreBody').innerHTML = \`
              <div style="display:flex; flex-direction:column; gap:12px;">
                <div style="background:var(--bg-main); padding:12px; border-radius:8px;">
                  <strong>Live Store Footfall:</strong> \${metrics.visitors || '1,420'} visitors today
                </div>
                <div style="background:var(--bg-main); padding:12px; border-radius:8px;">
                  <strong>Active Store GMV Volume:</strong> \${metrics.revenue || '$12,450.00'}
                </div>
                <div style="background:var(--bg-main); padding:12px; border-radius:8px;">
                  <strong>Active Promotion:</strong> \${metrics.active_offer || '25% Off Selected Catalog'}
                </div>
              </div>
            \`;
          } catch (err) {
            document.getElementById('modalStoreBody').innerHTML = 'Store telemetry view ready for ' + storeName;
          }
        }

        function closeStoreModal() {
          document.getElementById('storeModal').style.display = 'none';
        }

        async function triggerAdminBackup() {
          alert('⏳ Initiating database snapshot backup...');
          try {
            const res = await fetch('/api/admin/backup', { method: 'POST' });
            const data = await res.json();
            alert('✅ Backup created successfully: ' + (data.filename || 'backup.json'));
          } catch (err) {
            alert('❌ Backup failed: ' + err.message);
          }
        }

        function exportDataReport(format) {
          alert('📄 Exporting AXIONIX Mall Analytics report as ' + format.toUpperCase());
        }

        // Initialize dashboard on load
        refreshDashboardData();
      </script>

    </body>
    </html>
  `);
});r)';
            out.innerText = '❌ Anonymization failed: ' + err.message;
          }
        }

        // Initial Load
        refreshStores();
      </script>
    </body>
    </html>
  `);
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Root route (Redirects to Admin Dashboard)
app.get('/', (req, res) => {
  res.redirect('/admin');
});

// Mount API Routes
app.use('/api/auth', authRoutes(prisma));
app.use('/api', brandRoutes(prisma));
app.use('/api', orderRoutes(prisma));
app.use('/api/tenant', tenantRoutes(prisma));
app.use('/api', adminRoutes(prisma));

// Global 404 Handler
app.use((req, res) => {
  res.status(404).json({ success: false, error: `Endpoint ${req.originalUrl} not found` });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled Exception:', err);
  res.status(500).json({ success: false, error: 'Internal server error' });
});

// Graceful Shutdown
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

// Start Server (Only when not running in Vercel Serverless environment)
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(`🚀 Mall Captive Portal Backend running on port ${PORT}`);
    console.log(`🌐 Base URL: http://localhost:${PORT}`);
    console.log(`🔒 Network Gateway Middleware: Active`);
    console.log(`=======================================================`);
  });
}

module.exports = app;
