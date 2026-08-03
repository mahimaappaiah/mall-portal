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

// Premium AXIONIX Smart Mall Enterprise Admin Dashboard Route
app.get(['/admin', '/admin/dashboard'], (req, res) => {
  res.setHeader('Content-Type', 'text/html');
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>AXIONIX Smart Mall — Admin Dashboard</title>
      <!-- Google Fonts & Chart.js -->
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
      <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

      <style>
        :root {
          --bg: #F8FAFC;
          --sidebar-bg: #FFFFFF;
          --card-bg: #FFFFFF;
          --border: #E2E8F0;
          --primary: #2563EB;
          --primary-hover: #1D4ED8;
          --primary-light: #EFF6FF;
          --success: #10B981;
          --success-light: #ECFDF5;
          --warning: #F59E0B;
          --warning-light: #FFFBEB;
          --danger: #EF4444;
          --text-main: #0F172A;
          --text-sub: #64748B;
          --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
          --shadow-md: 0 4px 12px -2px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
          --shadow-lg: 0 10px 25px -3px rgba(0, 0, 0, 0.06), 0 4px 6px -2px rgba(0, 0, 0, 0.02);
        }

        * { box-sizing: border-box; }

        body {
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
          background-color: var(--bg);
          color: var(--text-main);
          margin: 0;
          padding: 0;
          display: flex;
          height: 100vh;
          overflow: hidden;
        }

        /* Left Sidebar */
        .sidebar {
          width: 260px;
          background: var(--sidebar-bg);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          z-index: 10;
          flex-shrink: 0;
        }

        .sidebar-header {
          padding: 24px;
          border-bottom: 1px solid var(--border);
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 800;
          font-size: 18px;
          color: var(--text-main);
          letter-spacing: -0.4px;
        }

        .logo-icon {
          width: 36px;
          height: 36px;
          background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 18px;
          box-shadow: 0 4px 10px rgba(37, 99, 235, 0.25);
        }

        .brand-subtitle {
          font-size: 11px;
          font-weight: 600;
          color: var(--primary);
          text-transform: uppercase;
          letter-spacing: 0.8px;
          margin-top: 4px;
          display: block;
        }

        .nav-list {
          list-style: none;
          padding: 16px 12px;
          margin: 0;
          overflow-y: auto;
          flex: 1;
        }

        .nav-item {
          margin-bottom: 4px;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 14px;
          border-radius: 8px;
          color: var(--text-sub);
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          transition: all 0.15s ease;
        }

        .nav-link:hover {
          background: var(--bg);
          color: var(--text-main);
        }

        .nav-link.active {
          background: var(--primary-light);
          color: var(--primary);
          font-weight: 600;
        }

        .nav-icon {
          font-size: 16px;
          width: 20px;
          text-align: center;
        }

        .sidebar-footer {
          padding: 16px 20px;
          border-top: 1px solid var(--border);
          background: #FAFAFA;
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .user-avatar {
          width: 38px;
          height: 38px;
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
          font-weight: 600;
          color: var(--text-main);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .user-role {
          font-size: 11px;
          color: var(--text-sub);
        }

        .btn-logout {
          background: transparent;
          border: none;
          color: var(--text-sub);
          cursor: pointer;
          font-size: 14px;
          padding: 4px;
        }

        .btn-logout:hover { color: var(--danger); }

        /* Main Content Container */
        .main-wrapper {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        /* Top Navigation Header */
        .topnav {
          height: 64px;
          background: var(--card-bg);
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 28px;
          flex-shrink: 0;
        }

        .search-container {
          position: relative;
          width: 320px;
        }

        .search-input {
          width: 100%;
          padding: 8px 14px 8px 36px;
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: 8px;
          font-size: 13px;
          outline: none;
          color: var(--text-main);
        }

        .search-input:focus { border-color: var(--primary); background: #FFFFFF; }

        .search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-sub);
          font-size: 13px;
        }

        .topnav-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .badge-pill {
          background: var(--bg);
          border: 1px solid var(--border);
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 500;
          color: var(--text-sub);
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .dot-online {
          width: 7px;
          height: 7px;
          background: var(--success);
          border-radius: 50%;
          box-shadow: 0 0 6px rgba(16, 185, 129, 0.6);
        }

        /* Scrollable Content Body */
        .content-body {
          flex: 1;
          overflow-y: auto;
          padding: 28px;
        }

        /* Welcome Banner */
        .welcome-banner {
          background: linear-gradient(135deg, #FFFFFF 0%, #F1F5F9 100%);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 24px 28px;
          margin-bottom: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: var(--shadow-sm);
        }

        .welcome-title {
          font-size: 22px;
          font-weight: 800;
          color: var(--text-main);
          margin: 0 0 6px 0;
          letter-spacing: -0.4px;
        }

        .welcome-sub {
          font-size: 13px;
          color: var(--text-sub);
          margin: 0;
        }

        .stats-summary-pills {
          display: flex;
          gap: 12px;
        }

        .stat-pill {
          background: #FFFFFF;
          border: 1px solid var(--border);
          padding: 8px 16px;
          border-radius: 10px;
          font-size: 12px;
          font-weight: 600;
          color: var(--text-main);
        }

        /* Metric Cards Grid */
        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
          margin-bottom: 28px;
        }

        .metric-card {
          background: var(--card-bg);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 18px 20px;
          box-shadow: var(--shadow-sm);
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .metric-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
          border-color: #CBD5E1;
        }

        .metric-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .metric-title {
          font-size: 12px;
          font-weight: 600;
          color: var(--text-sub);
          text-transform: uppercase;
          letter-spacing: 0.4px;
        }

        .metric-icon-box {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: var(--primary-light);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
        }

        .metric-value {
          font-size: 26px;
          font-weight: 800;
          color: var(--text-main);
          margin: 0 0 6px 0;
          letter-spacing: -0.6px;
        }

        .metric-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .change-pill {
          font-size: 11px;
          font-weight: 600;
          color: var(--success);
          background: var(--success-light);
          padding: 2px 8px;
          border-radius: 6px;
        }

        /* Charts Layout */
        .charts-row {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 20px;
          margin-bottom: 28px;
        }

        @media (max-width: 1100px) {
          .charts-row { grid-template-columns: 1fr; }
        }

        .chart-card {
          background: var(--card-bg);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 22px;
          box-shadow: var(--shadow-sm);
        }

        .card-title {
          font-size: 15px;
          font-weight: 700;
          color: var(--text-main);
          margin: 0 0 18px 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .chart-container {
          position: relative;
          height: 280px;
          width: 100%;
        }

        /* Two Column Grid for Store Table & Feed */
        .section-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 20px;
          margin-bottom: 28px;
        }

        @media (max-width: 1100px) {
          .section-grid { grid-template-columns: 1fr; }
        }

        /* Table Styling */
        .table-responsive {
          overflow-x: auto;
        }

        .data-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 13px;
        }

        .data-table th {
          padding: 12px 14px;
          font-size: 11px;
          font-weight: 700;
          color: var(--text-sub);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          border-bottom: 1px solid var(--border);
          background: #FAFAFA;
        }

        .data-table td {
          padding: 14px;
          border-bottom: 1px solid var(--border);
          color: var(--text-main);
          vertical-align: middle;
        }

        .data-table tr:hover { background: #F8FAFC; }

        .store-cell {
          font-weight: 600;
          color: var(--text-main);
        }

        .status-badge {
          font-size: 11px;
          font-weight: 600;
          padding: 3px 8px;
          border-radius: 6px;
        }

        .badge-active { background: var(--success-light); color: var(--success); }
        .badge-busy { background: var(--warning-light); color: var(--warning); }

        .btn-sm {
          padding: 6px 12px;
          font-size: 12px;
          font-weight: 600;
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: 6px;
          color: var(--text-main);
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-sm:hover { background: var(--primary); color: white; border-color: var(--primary); }

        /* Activity Feed */
        .feed-list {
          list-style: none;
          padding: 0;
          margin: 0;
          max-height: 380px;
          overflow-y: auto;
        }

        .feed-item {
          padding: 12px 0;
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }

        .feed-item:last-child { border-bottom: none; }

        .feed-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--primary);
          margin-top: 6px;
          flex-shrink: 0;
        }

        .feed-text {
          font-size: 12px;
          color: var(--text-main);
          line-height: 1.4;
        }

        .feed-time {
          font-size: 11px;
          color: var(--text-sub);
          margin-top: 2px;
        }

        /* Health & Campaign Row */
        .info-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 28px;
        }

        @media (max-width: 900px) {
          .info-row { grid-template-columns: 1fr; }
        }

        .health-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
          gap: 12px;
        }

        .health-card {
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 12px;
          text-align: center;
        }

        .health-val {
          font-size: 18px;
          font-weight: 700;
          color: var(--text-main);
        }

        .health-lbl {
          font-size: 11px;
          color: var(--text-sub);
          margin-top: 4px;
        }

        /* Export Bar */
        .export-bar {
          background: var(--card-bg);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 16px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .export-btns {
          display: flex;
          gap: 10px;
        }

        .btn-action {
          background: var(--primary);
          color: white;
          border: none;
          padding: 9px 18px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }

        .btn-action:hover { background: var(--primary-hover); }

        .btn-outline {
          background: #FFFFFF;
          color: var(--text-main);
          border: 1px solid var(--border);
          padding: 9px 18px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }

        .btn-outline:hover { background: var(--bg); }
      </style>
    </head>
    <body>

      <!-- Left Sidebar Navigation -->
      <aside class="sidebar">
        <div>
          <div class="sidebar-header">
            <div class="logo">
              <div class="logo-icon">⚡</div>
              <span>AXIONIX</span>
            </div>
            <span class="brand-subtitle">Smart Mall Admin</span>
          </div>

          <ul class="nav-list">
            <li class="nav-item"><a href="#" class="nav-link active"><span class="nav-icon">📊</span> Dashboard</a></li>
            <li class="nav-item"><a href="#" class="nav-link"><span class="nav-icon">🏢</span> Mall Overview</a></li>
            <li class="nav-item"><a href="#" class="nav-link"><span class="nav-icon">👥</span> Connected Users</a></li>
            <li class="nav-item"><a href="#" class="nav-link"><span class="nav-icon">🏬</span> Store Directory</a></li>
            <li class="nav-item"><a href="#" class="nav-link"><span class="nav-icon">🛒</span> Orders Today</a></li>
            <li class="nav-item"><a href="#" class="nav-link"><span class="nav-icon">📅</span> Reservations</a></li>
            <li class="nav-item"><a href="#" class="nav-link"><span class="nav-icon">📈</span> Analytics Engine</a></li>
            <li class="nav-item"><a href="#" class="nav-link"><span class="nav-icon">📣</span> Campaigns</a></li>
            <li class="nav-item"><a href="#" class="nav-link"><span class="nav-icon">🎟️</span> Coupons</a></li>
            <li class="nav-item"><a href="#" class="nav-link"><span class="nav-icon">📦</span> Inventory Sync</a></li>
            <li class="nav-item"><a href="#" class="nav-link"><span class="nav-icon">📄</span> Reports & Exports</a></li>
            <li class="nav-item"><a href="#" class="nav-link"><span class="nav-icon">🔔</span> Gateway Logs</a></li>
            <li class="nav-item"><a href="#" class="nav-link"><span class="nav-icon">⚙️</span> System Settings</a></li>
          </ul>
        </div>

        <div class="sidebar-footer">
          <div class="user-profile">
            <div class="user-avatar">MA</div>
            <div class="user-info">
              <div class="user-name">Mahima Appaiah</div>
              <div class="user-role">Mall Administrator</div>
            </div>
            <button class="btn-logout" title="Logout" onclick="window.location.href='/portal'">🚪</button>
          </div>
        </div>
      </aside>

      <!-- Main Workspace Container -->
      <div class="main-wrapper">

        <!-- Top Navigation Bar -->
        <header class="topnav">
          <div class="search-container">
            <span class="search-icon">🔍</span>
            <input type="text" class="search-input" placeholder="Search stores, users, orders, telemetry...">
          </div>

          <div class="topnav-actions">
            <div class="badge-pill">📍 AXIONIX Phoenix Galleria</div>
            <div class="badge-pill" id="liveClock">📅 Aug 3, 2026 | --:--</div>
            <div class="badge-pill"><span class="dot-online"></span> Gateway 5G Active</div>
            <div class="badge-pill" style="cursor:pointer;" onclick="alert('3 System Notifications: 1. Gateway AP-12 bandwidth 185Mbps. 2. Zara inventory sync completed. 3. Daily backup created.')">🔔 3</div>
          </div>
        </header>

        <!-- Scrollable Dashboard Content -->
        <main class="content-body">

          <!-- Welcome Banner -->
          <div class="welcome-banner">
            <div>
              <h1 class="welcome-title">Welcome back, Mall Administrator</h1>
              <p class="welcome-sub">AXIONIX Smart Mall Operations & Customer Analytics Console</p>
            </div>
            <div class="stats-summary-pills">
              <div class="stat-pill">Occupancy: 84%</div>
              <div class="stat-pill">AP Gateway: 99.98%</div>
            </div>
          </div>

          <!-- 8 Metric Cards Grid -->
          <div class="metrics-grid">
            <!-- Metric 1 -->
            <div class="metric-card">
              <div class="metric-header">
                <span class="metric-title">Connected Devices</span>
                <div class="metric-icon-box">📶</div>
              </div>
              <div class="metric-value">1,428</div>
              <div class="metric-footer">
                <span class="change-pill">+12.4% vs yesterday</span>
                <svg width="40" height="16"><path d="M2 14 L12 8 L22 10 L38 2" stroke="#10B981" stroke-width="2" fill="none"/></svg>
              </div>
            </div>

            <!-- Metric 2 -->
            <div class="metric-card">
              <div class="metric-header">
                <span class="metric-title">New Registrations</span>
                <div class="metric-icon-box">📝</div>
              </div>
              <div class="metric-value">342</div>
              <div class="metric-footer">
                <span class="change-pill">+8.2%</span>
                <svg width="40" height="16"><path d="M2 12 L12 14 L22 6 L38 3" stroke="#10B981" stroke-width="2" fill="none"/></svg>
              </div>
            </div>

            <!-- Metric 3 -->
            <div class="metric-card">
              <div class="metric-header">
                <span class="metric-title">Orders Today</span>
                <div class="metric-icon-box">🛒</div>
              </div>
              <div class="metric-value">186</div>
              <div class="metric-footer">
                <span class="change-pill">+15.3%</span>
                <svg width="40" height="16"><path d="M2 14 L14 6 L26 10 L38 2" stroke="#10B981" stroke-width="2" fill="none"/></svg>
              </div>
            </div>

            <!-- Metric 4 -->
            <div class="metric-card">
              <div class="metric-header">
                <span class="metric-title">Reservations</span>
                <div class="metric-icon-box">📅</div>
              </div>
              <div class="metric-value">64</div>
              <div class="metric-footer">
                <span class="change-pill">+4.1%</span>
                <svg width="40" height="16"><path d="M2 10 L14 12 L26 8 L38 4" stroke="#10B981" stroke-width="2" fill="none"/></svg>
              </div>
            </div>

            <!-- Metric 5 -->
            <div class="metric-card">
              <div class="metric-header">
                <span class="metric-title">Store Visits</span>
                <div class="metric-icon-box">🏬</div>
              </div>
              <div class="metric-value">3,890</div>
              <div class="metric-footer">
                <span class="change-pill">+18.9%</span>
                <svg width="40" height="16"><path d="M2 14 L12 9 L24 11 L38 2" stroke="#10B981" stroke-width="2" fill="none"/></svg>
              </div>
            </div>

            <!-- Metric 6 -->
            <div class="metric-card">
              <div class="metric-header">
                <span class="metric-title">Revenue Generated</span>
                <div class="metric-icon-box">💰</div>
              </div>
              <div class="metric-value">$24,680</div>
              <div class="metric-footer">
                <span class="change-pill">+22.1%</span>
                <svg width="40" height="16"><path d="M2 14 L12 6 L24 8 L38 1" stroke="#10B981" stroke-width="2" fill="none"/></svg>
              </div>
            </div>

            <!-- Metric 7 -->
            <div class="metric-card">
              <div class="metric-header">
                <span class="metric-title">Avg Session Time</span>
                <div class="metric-icon-box">⏱️</div>
              </div>
              <div class="metric-value">42m</div>
              <div class="metric-footer">
                <span class="change-pill">+3.5%</span>
                <svg width="40" height="16"><path d="M2 8 L14 10 L26 6 L38 3" stroke="#10B981" stroke-width="2" fill="none"/></svg>
              </div>
            </div>

            <!-- Metric 8 -->
            <div class="metric-card">
              <div class="metric-header">
                <span class="metric-title">QR Scans</span>
                <div class="metric-icon-box">📷</div>
              </div>
              <div class="metric-value">912</div>
              <div class="metric-footer">
                <span class="change-pill">+27.4%</span>
                <svg width="40" height="16"><path d="M2 14 L12 8 L24 12 L38 2" stroke="#10B981" stroke-width="2" fill="none"/></svg>
              </div>
            </div>
          </div>

          <!-- Charts Row -->
          <div class="charts-row">
            <!-- Line Chart -->
            <div class="chart-card">
              <h3 class="card-title">
                <span>Connected WiFi Users Throughout Day</span>
                <span style="font-size:12px; color:var(--text-sub); font-weight:500;">Hourly Trend</span>
              </h3>
              <div class="chart-container">
                <canvas id="userTrendChart"></canvas>
              </div>
            </div>

            <!-- Donut Chart -->
            <div class="chart-card">
              <h3 class="card-title">
                <span>Category Distribution</span>
                <span style="font-size:12px; color:var(--text-sub); font-weight:500;">Visits Share</span>
              </h3>
              <div class="chart-container">
                <canvas id="categoryDonutChart"></canvas>
              </div>
            </div>
          </div>

          <!-- Section Grid: Store Performance & Activity Feed -->
          <div class="section-grid">

            <!-- Store Performance Table -->
            <div class="chart-card">
              <h3 class="card-title">
                <span>Store Performance Directory</span>
                <span style="font-size:12px; color:var(--primary); font-weight:600; cursor:pointer;" onclick="fetchMallDashboardData()">🔄 Refresh</span>
              </h3>

              <div class="table-responsive">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Store</th>
                      <th>Floor</th>
                      <th>Visitors</th>
                      <th>Orders</th>
                      <th>Reservations</th>
                      <th>Conversion</th>
                      <th>Revenue</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody id="storeTableBody">
                    <!-- Populated dynamically via JS API fetch -->
                    <tr><td colspan="9" style="text-align:center; padding:24px; color:var(--text-sub);">Loading store directory & analytics...</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Recent Customer Activity Feed -->
            <div class="chart-card">
              <h3 class="card-title">
                <span>Recent Customer Activity</span>
                <span style="font-size:11px; color:var(--success); font-weight:600;">● LIVE FEED</span>
              </h3>

              <ul class="feed-list" id="activityFeed">
                <li class="feed-item">
                  <div class="feed-dot"></div>
                  <div>
                    <div class="feed-text"><strong>Mahima</strong> connected to AXIONIX_GUEST_5G</div>
                    <div class="feed-time">Just now • Ground Floor</div>
                  </div>
                </li>
                <li class="feed-item">
                  <div class="feed-dot"></div>
                  <div>
                    <div class="feed-text"><strong>Alex Chen</strong> scanned QR Code at Nike Store</div>
                    <div class="feed-time">2 mins ago • Ground Floor</div>
                  </div>
                </li>
                <li class="feed-item">
                  <div class="feed-dot"></div>
                  <div>
                    <div class="feed-text"><strong>Sarah Jenkins</strong> reserved a table at Starbucks</div>
                    <div class="feed-time">5 mins ago • Ground Floor</div>
                  </div>
                </li>
                <li class="feed-item">
                  <div class="feed-dot"></div>
                  <div>
                    <div class="feed-text"><strong>David K.</strong> ordered 2 Crunchwrap Supremes at Taco Bell</div>
                    <div class="feed-time">12 mins ago • 1st Floor</div>
                  </div>
                </li>
                <li class="feed-item">
                  <div class="feed-dot"></div>
                  <div>
                    <div class="feed-text"><strong>Elena Rostova</strong> redeemed 20% Off Coupon at Zara</div>
                    <div class="feed-time">18 mins ago • Ground Floor</div>
                  </div>
                </li>
              </ul>
            </div>

          </div>

          <!-- Info Row: Network Health & Campaign Performance -->
          <div class="info-row">

            <!-- Network Health -->
            <div class="chart-card">
              <h3 class="card-title">Network Gateway Health</h3>
              <div class="health-grid">
                <div class="health-card">
                  <div class="health-val" style="color:var(--success);">99.98%</div>
                  <div class="health-lbl">WiFi Uptime</div>
                </div>
                <div class="health-card">
                  <div class="health-val">185 Mbps</div>
                  <div class="health-lbl">Average Speed</div>
                </div>
                <div class="health-card">
                  <div class="health-val" style="color:var(--primary);">Active</div>
                  <div class="health-lbl">Gateway Status</div>
                </div>
                <div class="health-card">
                  <div class="health-val">48 / 48</div>
                  <div class="health-lbl">Access Points</div>
                </div>
                <div class="health-card">
                  <div class="health-val">0.02%</div>
                  <div class="health-lbl">Failed Conn.</div>
                </div>
              </div>
            </div>

            <!-- Campaign Performance -->
            <div class="chart-card">
              <h3 class="card-title">Active Campaign Performance</h3>
              <div class="health-grid">
                <div class="health-card">
                  <div class="health-val">6 Promos</div>
                  <div class="health-lbl">Active Campaigns</div>
                </div>
                <div class="health-card">
                  <div class="health-val" style="color:var(--primary);">418</div>
                  <div class="health-lbl">Coupons Redeemed</div>
                </div>
                <div class="health-card">
                  <div class="health-val">1,250</div>
                  <div class="health-lbl">Pushes Sent</div>
                </div>
                <div class="health-card">
                  <div class="health-val" style="color:var(--success);">34.2%</div>
                  <div class="health-lbl">Offer CTR</div>
                </div>
              </div>
            </div>

          </div>

          <!-- Reports & Export Bar -->
          <div class="export-bar">
            <div>
              <strong style="font-size:14px;">Analytics Reports & Snapshot Exports</strong>
              <div style="font-size:12px; color:var(--text-sub); margin-top:2px;">Download certified mall performance reports in PDF or CSV formats.</div>
            </div>
            <div class="export-btns">
              <button class="btn-outline" onclick="alert('Exporting Daily Executive PDF Report...')">📄 Export PDF</button>
              <button class="btn-outline" onclick="exportCSV()">📊 Export Excel (CSV)</button>
              <button class="btn-action" onclick="fetchMallDashboardData()">🔄 Run Telemetry Audit</button>
            </div>
          </div>

        </main>
      </div>

      <!-- JavaScript for Live Data & Chart Rendering -->
      <script>
        // Real-time Clock
        function updateClock() {
          const now = new Date();
          const options = { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
          document.getElementById('liveClock').innerText = '📅 ' + now.toLocaleDateString('en-US', options);
        }
        setInterval(updateClock, 1000);
        updateClock();

        // Render Charts using Chart.js
        document.addEventListener('DOMContentLoaded', () => {
          // 1. Line Chart: Connected Users
          const ctxLine = document.getElementById('userTrendChart').getContext('2d');
          new Chart(ctxLine, {
            type: 'line',
            data: {
              labels: ['8 AM', '10 AM', '12 PM', '2 PM', '4 PM', '6 PM', '8 PM', '10 PM'],
              datasets: [{
                label: 'Connected Guest Devices',
                data: [320, 680, 1140, 1428, 1380, 1290, 950, 480],
                borderColor: '#2563EB',
                backgroundColor: 'rgba(37, 99, 235, 0.08)',
                fill: true,
                tension: 0.4,
                borderWidth: 3,
                pointBackgroundColor: '#2563EB'
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { display: false } },
              scales: {
                y: { grid: { color: '#F1F5F9' } },
                x: { grid: { display: false } }
              }
            }
          });

          // 2. Donut Chart: Category Share
          const ctxDonut = document.getElementById('categoryDonutChart').getContext('2d');
          new Chart(ctxDonut, {
            type: 'doughnut',
            data: {
              labels: ['Food & Dining', 'Clothing & Fashion', 'Accessories', 'Entertainment'],
              datasets: [{
                data: [36, 30, 19, 15],
                backgroundColor: ['#2563EB', '#38BDF8', '#F59E0B', '#10B981'],
                borderWidth: 0
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { position: 'bottom' } },
              cutout: '70%'
            }
          });
        });

        // Fetch Live Dashboard Data from /api/brands and /api/dashboard/mall
        async function fetchMallDashboardData() {
          const tbody = document.getElementById('storeTableBody');

          try {
            const res = await fetch('/api/brands');
            if (!res.ok) throw new Error('API fetch failed');
            const data = await res.json();
            const brands = data.brands || [];

            if (brands.length === 0) {
              tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;">No store data available.</td></tr>';
              return;
            }

            tbody.innerHTML = brands.map((b, i) => {
              const visitors = Math.floor(b.final_score * 800) + 120;
              const orders = Math.floor(visitors * 0.18);
              const reservations = Math.floor(visitors * 0.06);
              const convRate = ((orders / visitors) * 100).toFixed(1) + '%';
              const revenue = '$' + (orders * 45 + reservations * 30).toLocaleString();
              const statusClass = b.tier_priority === 1 ? 'badge-active' : 'badge-busy';
              const statusText = b.tier_priority === 1 ? 'Peak Active' : 'Normal';

              return \`
                <tr>
                  <td class="store-cell">\${b.name}</td>
                  <td>\${b.floor} Floor</td>
                  <td>\${visitors}</td>
                  <td>\${orders}</td>
                  <td>\${reservations}</td>
                  <td><strong>\${convRate}</strong></td>
                  <td>\${revenue}</td>
                  <td><span class="status-badge \${statusClass}">\${statusText}</span></td>
                  <td><button class="btn-sm" onclick="alert('Store Specs: \${b.name} | Category: \${b.category} | Active Offer: \${b.active_offer || "None"}')">View Details</button></td>
                </tr>
              \`;
            }).join('');

          } catch (err) {
            tbody.innerHTML = '<tr><td colspan="9" style="text-align:center; color:#EF4444;">❌ Failed to load live database telemetry.</td></tr>';
          }
        }

        function exportCSV() {
          const csvContent = "data:text/csv;charset=utf-8,Store,Floor,Category,Visitors,Orders,Revenue\\nNike,Ground,Clothing,1420,256,$18400\\nStarbucks,Ground,Food,1280,310,$9200\\nZara,Ground,Clothing,980,140,$11200";
          const encodedUri = encodeURI(csvContent);
          const link = document.createElement("a");
          link.setAttribute("href", encodedUri);
          link.setAttribute("download", "AXIONIX_Mall_Performance_Report.csv");
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }

        // Initial Data Fetch
        fetchMallDashboardData();
      </script>
    </body>
    </html>
  `);
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Root route
app.get('/', (req, res) => {
  res.redirect('/portal');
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
