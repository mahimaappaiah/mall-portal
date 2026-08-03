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

// Premium AXIONIX Smart Mall Retail Enterprise Admin Dashboard Route
app.get(['/admin', '/admin/dashboard'], (req, res) => {
  res.setHeader('Content-Type', 'text/html');
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>AXIONIX Retail Dashboard — Smart Mall Enterprise</title>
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
          --primary-red: #E11D48;
          --primary-red-hover: #BE123C;
          --primary-red-light: #FFF1F2;
          --primary-blue: #2563EB;
          --success: #10B981;
          --warning: #F59E0B;
          --purple: #8B5CF6;
          --text-main: #0F172A;
          --text-sub: #64748B;
          --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
          --shadow-md: 0 4px 12px -2px rgba(0, 0, 0, 0.05);
          --shadow-lg: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }

        * { box-sizing: border-box; }

        body {
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
          background-color: var(--bg);
          color: var(--text-main);
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          height: 100vh;
          overflow: hidden;
        }

        /* Top Header Navbar */
        .top-navbar {
          height: 68px;
          background: #FFFFFF;
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          z-index: 20;
          flex-shrink: 0;
        }

        .brand-header {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 240px;
          cursor: pointer;
        }

        .logo-badge {
          width: 38px;
          height: 38px;
          background: var(--primary-red);
          color: white;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 18px;
          box-shadow: 0 4px 10px rgba(225, 29, 72, 0.25);
        }

        .brand-name {
          font-weight: 800;
          font-size: 17px;
          color: var(--text-main);
          letter-spacing: -0.4px;
          line-height: 1.1;
        }

        .brand-sub {
          font-size: 10px;
          font-weight: 700;
          color: var(--text-sub);
          letter-spacing: 0.8px;
          text-transform: uppercase;
        }

        /* Search Bar */
        .search-wrapper {
          position: relative;
          width: 440px;
          cursor: pointer;
        }

        .search-input {
          width: 100%;
          padding: 10px 42px 10px 40px;
          background: #F1F5F9;
          border: 1px solid transparent;
          border-radius: 10px;
          font-size: 13px;
          outline: none;
          color: var(--text-main);
          transition: all 0.2s;
        }

        .search-input:focus {
          background: #FFFFFF;
          border-color: var(--border);
          box-shadow: 0 0 0 3px rgba(225, 29, 72, 0.08);
        }

        .search-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-sub);
          font-size: 14px;
        }

        .cmd-k {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          background: #FFFFFF;
          border: 1px solid var(--border);
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 11px;
          color: var(--text-sub);
          font-weight: 600;
        }

        .top-right-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .date-pill {
          background: #FFFFFF;
          border: 1px solid var(--border);
          padding: 8px 14px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 600;
          color: var(--text-main);
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          transition: border-color 0.2s;
        }

        .date-pill:hover { border-color: var(--primary-red); }

        .btn-download-report {
          background: var(--primary-red);
          color: white;
          border: none;
          padding: 9px 18px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          box-shadow: 0 4px 12px rgba(225, 29, 72, 0.25);
          transition: background 0.2s, transform 0.1s;
        }

        .btn-download-report:hover {
          background: var(--primary-red-hover);
          transform: translateY(-1px);
        }

        .icon-btn {
          background: #FFFFFF;
          border: 1px solid var(--border);
          width: 38px;
          height: 38px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          position: relative;
          color: var(--text-main);
          font-size: 15px;
          transition: border-color 0.2s;
        }

        .icon-btn:hover { border-color: var(--primary-red); }

        .notif-badge {
          position: absolute;
          top: 6px;
          right: 6px;
          width: 8px;
          height: 8px;
          background: var(--primary-red);
          border-radius: 50%;
          border: 2px solid #FFFFFF;
        }

        .avatar-pill {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #FFE4E6;
          color: var(--primary-red);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 13px;
          cursor: pointer;
          transition: transform 0.2s;
        }

        .avatar-pill:hover { transform: scale(1.05); }

        /* Layout Body */
        .app-body {
          flex: 1;
          display: flex;
          overflow: hidden;
        }

        /* Left Sidebar */
        .sidebar {
          width: 250px;
          background: var(--sidebar-bg);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 20px 14px;
          flex-shrink: 0;
          overflow-y: auto;
        }

        .branch-selector {
          margin-bottom: 20px;
        }

        .selector-label {
          font-size: 10px;
          font-weight: 700;
          color: var(--text-sub);
          text-transform: uppercase;
          letter-spacing: 0.8px;
          margin-bottom: 8px;
          display: block;
        }

        .branch-select {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid var(--border);
          border-radius: 10px;
          background: #FFFFFF;
          font-size: 12px;
          font-weight: 600;
          color: var(--text-main);
          outline: none;
          cursor: pointer;
        }

        .nav-group-label {
          font-size: 10px;
          font-weight: 700;
          color: var(--text-sub);
          text-transform: uppercase;
          letter-spacing: 0.8px;
          margin: 16px 0 8px 8px;
        }

        .sidebar-menu {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .menu-item {
          margin-bottom: 4px;
        }

        .menu-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 14px;
          border-radius: 10px;
          color: var(--text-sub);
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          transition: all 0.15s;
          cursor: pointer;
        }

        .menu-link:hover {
          background: #F8FAFC;
          color: var(--text-main);
        }

        .menu-link.active {
          background: var(--primary-red-light);
          color: var(--primary-red);
          font-weight: 700;
        }

        .link-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .menu-icon {
          font-size: 16px;
          width: 20px;
          text-align: center;
        }

        .tag-pill {
          font-size: 10px;
          font-weight: 700;
          padding: 2px 7px;
          border-radius: 999px;
        }

        .tag-new { background: #FFE4E6; color: var(--primary-red); }
        .tag-low { background: #FEF3C7; color: #D97706; }

        .profile-widget {
          display: flex;
          align-items: center;
          gap: 12px;
          padding-top: 16px;
          border-top: 1px solid var(--border);
          cursor: pointer;
        }

        .profile-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #FFE4E6;
          color: var(--primary-red);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 12px;
        }

        .profile-name {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-main);
        }

        .profile-role {
          font-size: 11px;
          color: var(--text-sub);
        }

        /* Main Dashboard Scrollable Area */
        .main-content {
          flex: 1;
          overflow-y: auto;
          padding: 24px;
        }

        /* Dark Branch Banner Card */
        .branch-banner {
          background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%);
          border-radius: 16px;
          padding: 20px 24px;
          color: white;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.2);
        }

        .banner-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .store-icon-box {
          width: 46px;
          height: 46px;
          background: rgba(225, 29, 72, 0.15);
          border: 1px solid rgba(225, 29, 72, 0.3);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
        }

        .banner-tags {
          display: flex;
          gap: 8px;
          align-items: center;
          margin-bottom: 4px;
        }

        .banner-tag {
          font-size: 10px;
          font-weight: 700;
          color: #94A3B8;
          text-transform: uppercase;
          letter-spacing: 0.6px;
        }

        .pos-online-pill {
          background: rgba(16, 185, 129, 0.15);
          color: #34D399;
          border: 1px solid rgba(16, 185, 129, 0.3);
          padding: 2px 8px;
          border-radius: 999px;
          font-size: 10px;
          font-weight: 700;
        }

        .branch-title {
          font-size: 22px;
          font-weight: 800;
          margin: 0;
          letter-spacing: -0.4px;
        }

        .banner-right {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .footfall-info {
          text-align: right;
          font-size: 13px;
          color: #94A3B8;
        }

        .footfall-info strong {
          font-size: 16px;
          color: white;
        }

        .btn-live-analytics {
          background: #FFFFFF;
          color: #0F172A;
          border: none;
          padding: 10px 18px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s;
        }

        .btn-live-analytics:hover { background: #F1F5F9; }

        /* 5 Stat Cards Row */
        .stat-cards-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 16px;
          margin-bottom: 24px;
        }

        @media (max-width: 1200px) {
          .stat-cards-grid { grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); }
        }

        .stat-card {
          background: #FFFFFF;
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 18px;
          display: flex;
          align-items: center;
          gap: 14px;
          box-shadow: var(--shadow-sm);
          transition: transform 0.2s, box-shadow 0.2s;
          cursor: pointer;
        }

        .stat-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
          border-color: var(--primary-red);
        }

        .stat-icon-wrapper {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          flex-shrink: 0;
        }

        .icon-sales { background: #ECFDF5; color: #10B981; }
        .icon-orders { background: #EFF6FF; color: #2563EB; }
        .icon-products { background: #F3E8FF; color: #8B5CF6; }
        .icon-customers { background: #FFF7ED; color: #F97316; }
        .icon-feedback { background: #FEF3C7; color: #D97706; }

        .stat-info { flex: 1; }

        .stat-lbl {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-sub);
          margin-bottom: 4px;
        }

        .stat-num {
          font-size: 20px;
          font-weight: 800;
          color: var(--text-main);
          margin: 0;
          letter-spacing: -0.4px;
        }

        /* Analytics & Top Products Grid */
        .analytics-grid {
          display: grid;
          grid-template-columns: 1.8fr 1.2fr;
          gap: 20px;
          margin-bottom: 24px;
        }

        @media (max-width: 1100px) {
          .analytics-grid { grid-template-columns: 1fr; }
        }

        .content-card {
          background: #FFFFFF;
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 22px;
          box-shadow: var(--shadow-sm);
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 18px;
        }

        .card-title-group h3 {
          font-size: 16px;
          font-weight: 800;
          margin: 0 0 2px 0;
          color: var(--text-main);
        }

        .card-sub {
          font-size: 12px;
          color: var(--text-sub);
        }

        .chart-legend {
          display: flex;
          gap: 14px;
          font-size: 12px;
          font-weight: 600;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .legend-dot { width: 8px; height: 8px; border-radius: 50%; }

        .chart-wrapper {
          position: relative;
          height: 300px;
          width: 100%;
        }

        /* Top Products Grid */
        .month-select {
          padding: 6px 12px;
          border: 1px solid var(--border);
          border-radius: 8px;
          font-size: 12px;
          font-weight: 600;
          color: var(--text-main);
          background: #FFFFFF;
          outline: none;
          cursor: pointer;
        }

        .products-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .product-card {
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 12px;
          display: flex;
          gap: 12px;
          align-items: center;
          cursor: pointer;
          transition: transform 0.2s, border-color 0.2s;
        }

        .product-card:hover {
          transform: translateY(-2px);
          border-color: var(--primary-red);
          background: #FFFFFF;
        }

        .product-thumb {
          width: 48px;
          height: 48px;
          border-radius: 8px;
          background: #FFFFFF;
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          flex-shrink: 0;
        }

        .product-details {
          flex: 1;
          overflow: hidden;
        }

        .product-name {
          font-size: 12px;
          font-weight: 700;
          color: var(--text-main);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin-bottom: 2px;
        }

        .product-price {
          font-size: 13px;
          font-weight: 800;
          color: var(--primary-blue);
        }

        .product-offer {
          font-size: 10px;
          font-weight: 700;
          color: var(--text-sub);
          margin-top: 2px;
        }

        /* Lower Row: Table & Recent Orders */
        .table-card {
          background: #FFFFFF;
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 22px;
          box-shadow: var(--shadow-sm);
        }

        .table-responsive { overflow-x: auto; }

        .retail-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 13px;
        }

        .retail-table th {
          padding: 12px 14px;
          font-size: 11px;
          font-weight: 700;
          color: var(--text-sub);
          text-transform: uppercase;
          letter-spacing: 0.6px;
          border-bottom: 1px solid var(--border);
          background: #FAFAFA;
        }

        .retail-table td {
          padding: 14px;
          border-bottom: 1px solid var(--border);
          color: var(--text-main);
          vertical-align: middle;
        }

        .retail-table tr:hover { background: #F8FAFC; }

        .status-pill {
          font-size: 11px;
          font-weight: 700;
          padding: 3px 8px;
          border-radius: 6px;
        }

        .status-active { background: #ECFDF5; color: #10B981; }
        .status-busy { background: #FEF3C7; color: #D97706; }

        .btn-view {
          padding: 6px 12px;
          font-size: 12px;
          font-weight: 600;
          background: #FFFFFF;
          border: 1px solid var(--border);
          border-radius: 6px;
          color: var(--text-main);
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-view:hover {
          background: var(--primary-red);
          color: white;
          border-color: var(--primary-red);
        }

        /* Universal Interactive Modal System */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(6px);
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.25s ease;
        }

        .modal-overlay.active {
          opacity: 1;
          pointer-events: auto;
        }

        .modal-box {
          background: #FFFFFF;
          border-radius: 20px;
          width: 90%;
          max-width: 680px;
          max-height: 85vh;
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-lg);
          transform: translateY(20px) scale(0.95);
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          overflow: hidden;
        }

        .modal-overlay.active .modal-box {
          transform: translateY(0) scale(1);
        }

        .modal-header {
          padding: 20px 24px;
          border-bottom: 1px solid var(--border);
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #FAFAFA;
        }

        .modal-title-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .modal-icon {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: var(--primary-red-light);
          color: var(--primary-red);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
        }

        .modal-title {
          font-size: 17px;
          font-weight: 800;
          color: var(--text-main);
          margin: 0;
        }

        .modal-subtitle {
          font-size: 12px;
          color: var(--text-sub);
          margin-top: 2px;
        }

        .modal-close {
          background: transparent;
          border: none;
          font-size: 20px;
          color: var(--text-sub);
          cursor: pointer;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s;
        }

        .modal-close:hover { background: #E2E8F0; color: var(--text-main); }

        .modal-body {
          padding: 24px;
          overflow-y: auto;
          flex: 1;
          font-size: 13px;
        }

        .modal-footer {
          padding: 16px 24px;
          border-top: 1px solid var(--border);
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          background: #FAFAFA;
        }

        .btn-modal-primary {
          background: var(--primary-red);
          color: white;
          border: none;
          padding: 9px 18px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }

        .btn-modal-secondary {
          background: #FFFFFF;
          color: var(--text-main);
          border: 1px solid var(--border);
          padding: 9px 18px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }

        .mini-stat-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 12px;
          margin-bottom: 20px;
        }

        .mini-stat-card {
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 12px;
          text-align: center;
        }

        .mini-stat-val { font-size: 18px; font-weight: 800; color: var(--text-main); }
        .mini-stat-lbl { font-size: 11px; color: var(--text-sub); margin-top: 4px; }
      </style>
    </head>
    <body>

      <!-- Top Header Navbar -->
      <header class="top-navbar">
        <div class="brand-header" onclick="openOverviewModal()">
          <div class="logo-badge">⚡</div>
          <div>
            <div class="brand-name">AXIONIX</div>
            <span class="brand-sub">RETAIL DASHBOARD</span>
          </div>
        </div>

        <div class="search-wrapper" onclick="openSearchModal()">
          <span class="search-icon">🔍</span>
          <input type="text" class="search-input" placeholder="Search stores, users, orders, telemetry..." readonly>
          <span class="cmd-k">⌘K</span>
        </div>

        <div class="top-right-actions">
          <div class="date-pill" id="datePill" onclick="openDateModal()">📅 Today (Aug 3, 2026)</div>
          <button class="btn-download-report" onclick="downloadReport()">📥 Download Report</button>
          <div class="icon-btn" onclick="openNotificationsModal()">
            🔔 <span class="notif-badge"></span>
          </div>
          <div class="avatar-pill" title="Mahima Appaiah (Store Manager)" onclick="openProfileModal()">MA</div>
        </div>
      </header>

      <!-- Main Body Container -->
      <div class="app-body">

        <!-- Left Sidebar Navigation -->
        <aside class="sidebar">
          <div>
            <div class="branch-selector">
              <span class="selector-label">ACTIVE BRANCH</span>
              <select class="branch-select" onchange="switchBranch(this.value)">
                <option value="Phoenix Marketcity Flagship" selected>AXIONIX - Phoenix Marketcity Flagship</option>
                <option value="Lulu Mall Grand">AXIONIX - Lulu Mall Grand</option>
                <option value="Shopper Stop Galleria">AXIONIX - Shopper Stop Galleria</option>
              </select>
            </div>

            <span class="nav-group-label">MAIN NAVIGATION</span>
            <ul class="sidebar-menu">
              <li class="menu-item">
                <a class="menu-link active" onclick="setActiveNav(this); openAnalyticsModal()">
                  <div class="link-left"><span class="menu-icon">📊</span> Dashboard</div>
                </a>
              </li>
              <li class="menu-item">
                <a class="menu-link" onclick="setActiveNav(this); openOrdersModal()">
                  <div class="link-left"><span class="menu-icon">🛒</span> Orders</div>
                  <span class="tag-pill tag-new">7 NEW</span>
                </a>
              </li>
              <li class="menu-item">
                <a class="menu-link" onclick="setActiveNav(this); openUsersModal()">
                  <div class="link-left"><span class="menu-icon">👥</span> Customers</div>
                </a>
              </li>
              <li class="menu-item">
                <a class="menu-link" onclick="setActiveNav(this); openInventoryModal()">
                  <div class="link-left"><span class="menu-icon">📦</span> Inventory</div>
                  <span class="tag-pill tag-low">LOW</span>
                </a>
              </li>
              <li class="menu-item">
                <a class="menu-link" onclick="setActiveNav(this); openFeedbackModal()">
                  <div class="link-left"><span class="menu-icon">⭐</span> Customer Feedback</div>
                </a>
              </li>
              <li class="menu-item">
                <a class="menu-link" onclick="setActiveNav(this); openReturnsModal()">
                  <div class="link-left"><span class="menu-icon">🔄</span> Return Product</div>
                </a>
              </li>
              <li class="menu-item">
                <a class="menu-link" onclick="setActiveNav(this); openCouponsModal()">
                  <div class="link-left"><span class="menu-icon">🎟️</span> Coupons</div>
                </a>
              </li>
              <li class="menu-item">
                <a class="menu-link" onclick="setActiveNav(this); openAnalyticsModal()">
                  <div class="link-left"><span class="menu-icon">📈</span> Analytics</div>
                </a>
              </li>
              <li class="menu-item">
                <a class="menu-link" onclick="setActiveNav(this); openReportsModal()">
                  <div class="link-left"><span class="menu-icon">📄</span> Reports</div>
                </a>
              </li>
              <li class="menu-item">
                <a class="menu-link" onclick="setActiveNav(this); openSettingsModal()">
                  <div class="link-left"><span class="menu-icon">❓</span> Help Center</div>
                </a>
              </li>
            </ul>
          </div>

          <div class="profile-widget" onclick="openProfileModal()">
            <div class="profile-avatar">MA</div>
            <div>
              <div class="profile-name">Mahima Appaiah</div>
              <div class="profile-role">Store & Mall Manager</div>
            </div>
          </div>
        </aside>

        <!-- Main Dashboard Workspace -->
        <main class="main-content">

          <!-- Dark Branch Banner Widget -->
          <div class="branch-banner">
            <div class="banner-left">
              <div class="store-icon-box">🏬</div>
              <div>
                <div class="banner-tags">
                  <span class="banner-tag">ACTIVE STORE BRANCH</span>
                  <span class="pos-online-pill">LIVE POS ONLINE</span>
                </div>
                <h2 class="branch-title" id="activeBranchTitle">Phoenix Marketcity - Malad West Flagship</h2>
              </div>
            </div>

            <div class="banner-right">
              <div class="footfall-info">
                Total Store Footfall Today: <strong id="footfallCount">14,280 visitors</strong>
              </div>
              <button class="btn-live-analytics" onclick="openOverviewModal()">Live Analytics</button>
            </div>
          </div>

          <!-- 5 Stat Cards Row -->
          <div class="stat-cards-grid">
            <div class="stat-card" onclick="openOrdersModal()">
              <div class="stat-icon-wrapper icon-sales">📈</div>
              <div class="stat-info">
                <div class="stat-lbl">Sales Today</div>
                <div class="stat-num">₹14,07,910</div>
              </div>
            </div>

            <div class="stat-card" onclick="openOrdersModal()">
              <div class="stat-icon-wrapper icon-orders">🛍️</div>
              <div class="stat-info">
                <div class="stat-lbl">Orders</div>
                <div class="stat-num">3,840</div>
              </div>
            </div>

            <div class="stat-card" onclick="openInventoryModal()">
              <div class="stat-icon-wrapper icon-products">📦</div>
              <div class="stat-info">
                <div class="stat-lbl">Products</div>
                <div class="stat-num">242</div>
              </div>
            </div>

            <div class="stat-card" onclick="openUsersModal()">
              <div class="stat-icon-wrapper icon-customers">👥</div>
              <div class="stat-info">
                <div class="stat-lbl">Customers</div>
                <div class="stat-num">1,428</div>
              </div>
            </div>

            <div class="stat-card" onclick="openFeedbackModal()">
              <div class="stat-icon-wrapper icon-feedback">⭐</div>
              <div class="stat-info">
                <div class="stat-lbl">Overall Feedback</div>
                <div class="stat-num">4.8 / 5 <span style="font-size:12px; color:var(--text-sub); font-weight:500;">★ (242)</span></div>
              </div>
            </div>
          </div>

          <!-- Analytics & Top Sales Products Row -->
          <div class="analytics-grid">

            <!-- Orders Status Chart Card -->
            <div class="content-card">
              <div class="card-header">
                <div class="card-title-group">
                  <h3>Orders Status</h3>
                  <span class="card-sub">Monthly breakdown of sales, orders, and returns</span>
                </div>
                <div class="chart-legend">
                  <div class="legend-item" style="cursor:pointer;" onclick="openOrdersModal()"><span class="legend-dot" style="background:#2563EB;"></span> Orders</div>
                  <div class="legend-item" style="cursor:pointer;" onclick="openAnalyticsModal()"><span class="legend-dot" style="background:#10B981;"></span> Sales</div>
                  <div class="legend-item" style="cursor:pointer;" onclick="openReturnsModal()"><span class="legend-dot" style="background:#F43F5E;"></span> Returns</div>
                </div>
              </div>

              <div class="chart-wrapper">
                <canvas id="ordersChart"></canvas>
              </div>
            </div>

            <!-- Top Sales Products Grid -->
            <div class="content-card">
              <div class="card-header">
                <div class="card-title-group">
                  <h3>Top Sales Products</h3>
                </div>
                <select class="month-select" onchange="alert('Filter updated for ' + this.value)">
                  <option>August 2026</option>
                  <option>July 2026</option>
                  <option>June 2026</option>
                </select>
              </div>

              <div class="products-grid">
                <div class="product-card" onclick="openProductModal('Nike Air Max 270', '₹14,500', 'VIP 15%', '👟', 'Nike Store (Ground Floor)', '34 in stock')">
                  <div class="product-thumb">👟</div>
                  <div class="product-details">
                    <div class="product-name">Nike Air Max 270</div>
                    <div class="product-price">₹14,500</div>
                    <div class="product-offer">VIP 15%</div>
                  </div>
                </div>

                <div class="product-card" onclick="openProductModal('Rolex Submariner Watch', '₹9,85,000', 'Flagship Off 10%', '⌚', 'Rolex Boutique (1st Floor)', '4 in stock')">
                  <div class="product-thumb">⌚</div>
                  <div class="product-details">
                    <div class="product-name">Rolex Submariner Watch</div>
                    <div class="product-price">₹9,85,000</div>
                    <div class="product-offer">Flagship Off 10%</div>
                  </div>
                </div>

                <div class="product-card" onclick="openProductModal('Zara Summer Hoodie', '₹4,990', 'Off 20%', '🧥', 'Zara Store (Ground Floor)', '62 in stock')">
                  <div class="product-thumb">🧥</div>
                  <div class="product-details">
                    <div class="product-name">Zara Summer Hoodie</div>
                    <div class="product-price">₹4,990</div>
                    <div class="product-offer">Off 20%</div>
                  </div>
                </div>

                <div class="product-card" onclick="openProductModal('MAC Powder Lipstick', '₹2,450', 'Off 15%', '💄', 'MAC Beauty (Ground Floor)', '115 in stock')">
                  <div class="product-thumb">💄</div>
                  <div class="product-details">
                    <div class="product-name">MAC Powder Lipstick</div>
                    <div class="product-price">₹2,450</div>
                    <div class="product-offer">Off 15%</div>
                  </div>
                </div>

                <div class="product-card" onclick="openProductModal('Prada Monolith Boots', '₹98,000', 'Off 25%', '👢', 'Prada Luxury (1st Floor)', '8 in stock')">
                  <div class="product-thumb">👢</div>
                  <div class="product-details">
                    <div class="product-name">Prada Monolith Boots</div>
                    <div class="product-price">₹98,000</div>
                    <div class="product-offer">Off 25%</div>
                  </div>
                </div>

                <div class="product-card" onclick="openProductModal('Starbucks Coffee Set', '₹1,850', 'Off 10%', '☕', 'Starbucks Cafe (Ground Floor)', '40 in stock')">
                  <div class="product-thumb">☕</div>
                  <div class="product-details">
                    <div class="product-name">Starbucks Coffee Set</div>
                    <div class="product-price">₹1,850</div>
                    <div class="product-offer">Off 10%</div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <!-- Store Directory Performance Table -->
          <div class="table-card">
            <div class="card-header">
              <div class="card-title-group">
                <h3>Store Performance Directory</h3>
                <span class="card-sub">Real-time mall brand footfall and revenue conversion</span>
              </div>
              <button class="btn-view" onclick="fetchLiveStoreData()">🔄 Refresh Live Telemetry</button>
            </div>

            <div class="table-responsive">
              <table class="retail-table">
                <thead>
                  <tr>
                    <th>Store Name</th>
                    <th>Floor</th>
                    <th>Visitors Today</th>
                    <th>Orders</th>
                    <th>Reservations</th>
                    <th>Conversion Rate</th>
                    <th>Revenue Today</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody id="adminTableBody">
                  <tr><td colspan="9" style="text-align:center; padding:24px; color:var(--text-sub);">Loading live store telemetry...</td></tr>
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>

      <!-- Universal Interactive Modal Window -->
      <div class="modal-overlay" id="adminModal" onclick="closeModalOnOverlay(event)">
        <div class="modal-box">
          <div class="modal-header">
            <div class="modal-title-wrap">
              <div class="modal-icon" id="modalIcon">⚡</div>
              <div>
                <h3 class="modal-title" id="modalTitle">AXIONIX Telemetry</h3>
                <div class="modal-subtitle" id="modalSubtitle">Live Operational Console</div>
              </div>
            </div>
            <button class="modal-close" onclick="closeModal()">✕</button>
          </div>

          <div class="modal-body" id="modalBody">
            <!-- Dynamic Modal Content Injected via JavaScript -->
          </div>

          <div class="modal-footer" id="modalFooter">
            <button class="btn-modal-secondary" onclick="closeModal()">Close</button>
            <button class="btn-modal-primary" id="modalPrimaryBtn" onclick="closeModal()">Confirm Action</button>
          </div>
        </div>
      </div>

      <!-- JavaScript for Full Interactivity & Modals -->
      <script>
        // Modal State Controller
        const modal = document.getElementById('adminModal');
        const modalIcon = document.getElementById('modalIcon');
        const modalTitle = document.getElementById('modalTitle');
        const modalSubtitle = document.getElementById('modalSubtitle');
        const modalBody = document.getElementById('modalBody');
        const modalFooter = document.getElementById('modalFooter');

        function openModal(icon, title, subtitle, bodyHTML, primaryBtnText, primaryAction) {
          modalIcon.innerText = icon;
          modalTitle.innerText = title;
          modalSubtitle.innerText = subtitle;
          modalBody.innerHTML = bodyHTML;
          if (primaryBtnText) {
            modalFooter.innerHTML = \`
              <button class="btn-modal-secondary" onclick="closeModal()">Close</button>
              <button class="btn-modal-primary" onclick="\${primaryAction || 'closeModal()'}">\${primaryBtnText}</button>
            \`;
          } else {
            modalFooter.innerHTML = \`<button class="btn-modal-secondary" onclick="closeModal()">Close</button>\`;
          }
          modal.classList.add('active');
        }

        function closeModal() { modal.classList.remove('active'); }
        function closeModalOnOverlay(e) { if (e.target === modal) closeModal(); }

        function setActiveNav(el) {
          document.querySelectorAll('.menu-link').forEach(link => link.classList.remove('active'));
          el.classList.add('active');
        }

        function switchBranch(branchName) {
          document.getElementById('activeBranchTitle').innerText = 'AXIONIX - ' + branchName;
          alert('Switched active branch telemetry to: ' + branchName);
          fetchLiveStoreData();
        }

        // 1. Mall Overview Modal
        function openOverviewModal() {
          openModal('🏢', 'AXIONIX Mall Operational Overview', 'Real-time telemetry for Phoenix Marketcity', \`
            <div class="mini-stat-row">
              <div class="mini-stat-card"><div class="mini-stat-val" style="color:var(--success);">48/48</div><div class="mini-stat-lbl">Access Points</div></div>
              <div class="mini-stat-card"><div class="mini-stat-val">14,280</div><div class="mini-stat-lbl">Footfall Today</div></div>
              <div class="mini-stat-card"><div class="mini-stat-val" style="color:var(--primary-blue);">185 Mbps</div><div class="mini-stat-lbl">Gateway Bandwidth</div></div>
            </div>
            <h4 style="margin:16px 0 8px 0; font-size:14px;">Floor Breakdown & Mall Capacity</h4>
            <table class="retail-table">
              <tr><th>Floor</th><th>Access Points</th><th>Connected Devices</th><th>Occupancy Rate</th></tr>
              <tr><td>Ground Floor</td><td>18 APs Online</td><td>620 Users</td><td>92% (Peak)</td></tr>
              <tr><td>1st Floor</td><td>16 APs Online</td><td>480 Users</td><td>78%</td></tr>
              <tr><td>2nd Floor</td><td>14 APs Online</td><td>328 Users</td><td>64%</td></tr>
            </table>
          \`, 'Export Footfall Map', 'downloadReport()');
        }

        // 2. Connected Users Modal
        function openUsersModal() {
          openModal('👥', 'Connected WiFi Users Console', 'Active guest devices registered on AXIONIX Gateway 5G', \`
            <div style="margin-bottom:12px; font-weight:600; color:var(--text-sub);">Showing 5 active devices out of 1,428 connected:</div>
            <table class="retail-table">
              <tr><th>User Name</th><th>IP Address</th><th>MAC Address</th><th>Duration</th><th>Action</th></tr>
              <tr><td>Mahima Appaiah</td><td>192.168.1.104</td><td>F4:D4:88:1A:3B</td><td>42 mins</td><td><button class="btn-view" onclick="alert('Session info logged')">Details</button></td></tr>
              <tr><td>Alex Chen</td><td>192.168.1.112</td><td>A2:89:C4:02:11</td><td>28 mins</td><td><button class="btn-view" onclick="alert('Session info logged')">Details</button></td></tr>
              <tr><td>Sarah Jenkins</td><td>192.168.1.145</td><td>8C:1A:65:E8:DF</td><td>15 mins</td><td><button class="btn-view" onclick="alert('Session info logged')">Details</button></td></tr>
              <tr><td>David K.</td><td>192.168.1.189</td><td>D0:3A:5E:9B:4C</td><td>54 mins</td><td><button class="btn-view" onclick="alert('Session info logged')">Details</button></td></tr>
              <tr><td>Elena Rostova</td><td>192.168.1.201</td><td>BE:F2:77:88:99</td><td>11 mins</td><td><button class="btn-view" onclick="alert('Session info logged')">Details</button></td></tr>
            </table>
          \`, 'Refresh Devices', 'openUsersModal()');
        }

        // 3. Orders Today Modal
        function openOrdersModal() {
          openModal('🛒', 'Orders Console', 'Recent orders placed via AXIONIX Captive Portal', \`
            <table class="retail-table">
              <tr><th>Order ID</th><th>Store</th><th>Items</th><th>Total Price</th><th>Status</th></tr>
              <tr><td>#ORD-8942</td><td>Nike Store</td><td>Nike Air Max 270 (Size 9)</td><td>₹14,500</td><td><span class="status-pill status-active">Completed</span></td></tr>
              <tr><td>#ORD-8941</td><td>Taco Bell</td><td>2x Crunchwrap Supreme</td><td>₹650</td><td><span class="status-pill status-active">Completed</span></td></tr>
              <tr><td>#ORD-8940</td><td>Starbucks</td><td>Iced Caramel Macchiato</td><td>₹420</td><td><span class="status-pill status-active">Completed</span></td></tr>
              <tr><td>#ORD-8939</td><td>Zara</td><td>Oversized Summer Hoodie</td><td>₹4,990</td><td><span class="status-pill status-busy">Processing</span></td></tr>
            </table>
          \`, 'Export Orders CSV', 'downloadReport()');
        }

        // 4. Inventory Console Modal
        function openInventoryModal() {
          openModal('📦', 'Inventory & Stock Sync Console', 'Live POS stock levels across all mall retail tenants', \`
            <div style="margin-bottom:12px; display:flex; justify-content:space-between; align-items:center;">
              <span>Low-stock alert thresholds active for 3 items:</span>
              <button class="btn-view" onclick="alert('POS Inventory Sync completed successfully!')">⚡ Sync POS Now</button>
            </div>
            <table class="retail-table">
              <tr><th>Product Name</th><th>Store</th><th>Category</th><th>Stock Level</th><th>Status</th></tr>
              <tr><td>Nike Air Max 270</td><td>Nike Store</td><td>Footwear</td><td>34 units</td><td><span class="status-pill status-active">In Stock</span></td></tr>
              <tr><td>Rolex Submariner Watch</td><td>Rolex Boutique</td><td>Watches</td><td>4 units</td><td><span class="status-pill status-busy">Low Stock</span></td></tr>
              <tr><td>Prada Monolith Boots</td><td>Prada Luxury</td><td>Footwear</td><td>8 units</td><td><span class="status-pill status-busy">Low Stock</span></td></tr>
              <tr><td>MAC Powder Lipstick</td><td>MAC Beauty</td><td>Cosmetics</td><td>115 units</td><td><span class="status-pill status-active">In Stock</span></td></tr>
            </table>
          \`, 'Trigger Automated Re-order', 'alert("Re-order requests dispatched to tenants")');
        }

        // 5. Customer Feedback Modal
        function openFeedbackModal() {
          openModal('⭐', 'Customer Feedback & Ratings Console', 'Verified guest reviews collected post-WiFi sign in', \`
            <div style="margin-bottom:12px; font-weight:700; font-size:16px;">Average Customer Rating: 4.8 / 5.0 ★ (242 Reviews)</div>
            <div style="display:flex; flex-direction:column; gap:10px;">
              <div style="background:var(--bg); border:1px solid var(--border); padding:12px; border-radius:10px;">
                <div style="font-weight:700; color:var(--warning);">★★★★★ 5.0 — Mahima A.</div>
                <div style="font-size:12px; color:var(--text-sub); margin-top:2px;">"WiFi speed at Nike store was blazing fast! Ordered shoes seamlessly from my phone."</div>
              </div>
              <div style="background:var(--bg); border:1px solid var(--border); padding:12px; border-radius:10px;">
                <div style="font-weight:700; color:var(--warning);">★★★★★ 5.0 — David K.</div>
                <div style="font-size:12px; color:var(--text-sub); margin-top:2px;">"Great captive portal layout. Easily reserved table at Starbucks."</div>
              </div>
            </div>
          \`, 'Export Feedback Report', 'downloadReport()');
        }

        // 6. Return Product Modal
        function openReturnsModal() {
          openModal('🔄', 'Returns & Refund Console', 'Product return authorizations and customer refunds', \`
            <table class="retail-table">
              <tr><th>Return ID</th><th>Order Ref</th><th>Store</th><th>Refund Amount</th><th>Status</th></tr>
              <tr><td>#RET-104</td><td>#ORD-8820</td><td>Zara</td><td>₹2,490</td><td><span class="status-pill status-active">Refunded</span></td></tr>
              <tr><td>#RET-105</td><td>#ORD-8814</td><td>Uniqlo</td><td>₹1,990</td><td><span class="status-pill status-busy">Pending Audit</span></td></tr>
            </table>
          \`, 'Process Pending Refund', 'alert("Refund request approved and processed via Gateway POS.")');
        }

        // 7. Coupons Modal
        function openCouponsModal() {
          openModal('🎟️', 'Active Campaigns & Promo Coupons', 'Live marketing campaigns and discount redemptions', \`
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:16px;">
              <div style="background:var(--bg); border:1px solid var(--border); padding:12px; border-radius:10px;">
                <strong style="color:var(--primary-red);">CODE: MALL20</strong>
                <div style="font-size:12px; color:var(--text-sub); margin-top:2px;">20% Off All Dining • 418 Redeemed</div>
              </div>
              <div style="background:var(--bg); border:1px solid var(--border); padding:12px; border-radius:10px;">
                <strong style="color:var(--primary-blue);">CODE: NIKEVIP15</strong>
                <div style="font-size:12px; color:var(--text-sub); margin-top:2px;">15% Off Nike Store • 186 Redeemed</div>
              </div>
            </div>
          \`, 'Create New Coupon', 'alert("Redirecting to Campaign Creator Console")');
        }

        // 8. Analytics Modal
        function openAnalyticsModal() {
          openModal('📈', 'Advanced Analytics Engine', 'Mall footfall conversion and category performance', \`
            <div class="mini-stat-row">
              <div class="mini-stat-card"><div class="mini-stat-val" style="color:var(--success);">19.2%</div><div class="mini-stat-lbl">Conversion Rate</div></div>
              <div class="mini-stat-card"><div class="mini-stat-val">42 mins</div><div class="mini-stat-lbl">Avg Dwelling Time</div></div>
              <div class="mini-stat-card"><div class="mini-stat-val" style="color:var(--primary-red);">₹14.07L</div><div class="mini-stat-lbl">Sales Revenue</div></div>
            </div>
            <p style="font-size:12px; color:var(--text-sub);">Peak mall activity window recorded today between 2:00 PM and 6:00 PM on Ground Floor.</p>
          \`, 'Download Deep Analytics PDF', 'downloadReport()');
        }

        // 9. Reports Modal
        function openReportsModal() {
          openModal('📄', 'Reports & Executive Snapshot Exports', 'Certified mall telemetry reports in CSV and PDF formats', \`
            <div style="display:flex; flex-direction:column; gap:10px;">
              <button class="btn-modal-secondary" style="text-align:left; padding:12px;" onclick="downloadReport()">📊 Download Daily Sales & Revenue CSV</button>
              <button class="btn-modal-secondary" style="text-align:left; padding:12px;" onclick="alert('Exporting PDF Executive Summary Report...')">📄 Download Executive PDF Overview</button>
            </div>
          \`);
        }

        // 10. System Settings Modal
        function openSettingsModal() {
          openModal('⚙️', 'AXIONIX Gateway & System Settings', 'Network SSID config, rate limits, and administrator credentials', \`
            <div style="display:flex; flex-direction:column; gap:12px;">
              <div>
                <label style="font-weight:600; font-size:12px;">WiFi SSID Name</label>
                <input type="text" class="search-input" value="AXIONIX_GUEST_5G" style="margin-top:4px; padding:8px;" readonly>
              </div>
              <div>
                <label style="font-weight:600; font-size:12px;">Captive Portal Session Timeout (mins)</label>
                <input type="number" class="search-input" value="120" style="margin-top:4px; padding:8px;">
              </div>
            </div>
          \`, 'Save Configuration', 'alert("System Settings saved successfully!")');
        }

        // 11. Notifications Modal
        function openNotificationsModal() {
          openModal('🔔', 'Live System Notifications', 'Active alerts from network gateway and retail POS', \`
            <div style="display:flex; flex-direction:column; gap:10px;">
              <div style="padding:10px; background:var(--bg); border:1px solid var(--border); border-radius:8px;">
                <strong>1. Gateway AP-12 Bandwidth Peak</strong>
                <div style="font-size:11px; color:var(--text-sub); margin-top:2px;">AP-12 Ground Floor bandwidth reached 185Mbps. Operations normal.</div>
              </div>
              <div style="padding:10px; background:var(--bg); border:1px solid var(--border); border-radius:8px;">
                <strong>2. Zara Inventory Sync Completed</strong>
                <div style="font-size:11px; color:var(--text-sub); margin-top:2px;">Successfully synced 62 SKU items from Zara POS server.</div>
              </div>
              <div style="padding:10px; background:var(--bg); border:1px solid var(--border); border-radius:8px;">
                <strong>3. Automated Database Backup Created</strong>
                <div style="font-size:11px; color:var(--text-sub); margin-top:2px;">Daily snapshot backup stored successfully.</div>
              </div>
            </div>
          \`, 'Mark All as Read', 'closeModal()');
        }

        // 12. Admin Profile Modal
        function openProfileModal() {
          openModal('👤', 'Administrator Profile', 'Mahima Appaiah — Mall Director & Super Administrator', \`
            <div class="mini-stat-row">
              <div class="mini-stat-card"><div class="mini-stat-val" style="color:var(--success);">Super Admin</div><div class="mini-stat-lbl">Role</div></div>
              <div class="mini-stat-card"><div class="mini-stat-val">Active</div><div class="mini-stat-lbl">Session</div></div>
            </div>
            <p style="font-size:12px; color:var(--text-sub);">Authenticated via JWT with full read/write permissions across all mall branches and tenant inventory APIs.</p>
          \`, 'Logout Admin', 'window.location.href="/portal"');
        }

        // 13. Search Modal
        function openSearchModal() {
          openModal('🔍', 'Global Search & Telemetry Filter', 'Search across stores, orders, products, and users', \`
            <input type="text" id="modalSearchInput" class="search-input" placeholder="Type store name, product SKU, order ID..." style="margin-bottom:16px; padding:10px 14px;" onkeyup="filterSearch(this.value)">
            <div id="searchResultsList" style="max-height:240px; overflow-y:auto; display:flex; flex-direction:column; gap:8px;">
              <div style="padding:8px; border-bottom:1px solid var(--border); cursor:pointer;" onclick="openProductModal('Nike Air Max 270', '₹14,500', 'VIP 15%', '👟', 'Nike Store', '34 in stock')">👟 <strong>Nike Air Max 270</strong> — Footwear (Nike Store)</div>
              <div style="padding:8px; border-bottom:1px solid var(--border); cursor:pointer;" onclick="openStoreDetailsModal('Nike Store')">🏬 <strong>Nike Store</strong> — Ground Floor (Tier 1 Priority)</div>
              <div style="padding:8px; border-bottom:1px solid var(--border); cursor:pointer;" onclick="openOrdersModal()">🛒 <strong>Order #ORD-8942</strong> — Nike Store (₹14,500)</div>
              <div style="padding:8px; border-bottom:1px solid var(--border); cursor:pointer;" onclick="openUsersModal()">👤 <strong>Mahima Appaiah</strong> — Connected User (192.168.1.104)</div>
            </div>
          \`);
          setTimeout(() => {
            const input = document.getElementById('modalSearchInput');
            if (input) input.focus();
          }, 100);
        }

        function filterSearch(val) {
          const list = document.getElementById('searchResultsList');
          if (!val) return;
          list.innerHTML = \`
            <div style="padding:8px; border-bottom:1px solid var(--border); cursor:pointer;" onclick="openStoreDetailsModal('\${val}')">🔍 Matching Store / Item: <strong>\${val}</strong></div>
            <div style="padding:8px; border-bottom:1px solid var(--border); cursor:pointer;" onclick="openOrdersModal()">🛒 Matching Order: <strong>#ORD-8942 (\${val})</strong></div>
          \`;
        }

        // 14. Date Range Picker Modal
        function openDateModal() {
          openModal('📅', 'Select Date Range', 'Filter telemetry and sales reports by date', \`
            <div style="display:flex; flex-direction:column; gap:8px;">
              <button class="btn-modal-secondary" onclick="setDate('Today (Aug 3, 2026)')">Today (Aug 3, 2026)</button>
              <button class="btn-modal-secondary" onclick="setDate('Yesterday (Aug 2, 2026)')">Yesterday (Aug 2, 2026)</button>
              <button class="btn-modal-secondary" onclick="setDate('Last 7 Days')">Last 7 Days</button>
              <button class="btn-modal-secondary" onclick="setDate('This Month (August 2026)')">This Month (August 2026)</button>
            </div>
          \`);
        }

        function setDate(txt) {
          document.getElementById('datePill').innerText = '📅 ' + txt;
          closeModal();
          alert('Filter applied for: ' + txt);
        }

        // 15. Product Details Modal
        function openProductModal(name, price, offer, thumb, location, stock) {
          openModal(thumb, name, location || 'Store Location', \`
            <div class="mini-stat-row">
              <div class="mini-stat-card"><div class="mini-stat-val" style="color:var(--primary-blue);">\${price}</div><div class="mini-stat-lbl">Price</div></div>
              <div class="mini-stat-card"><div class="mini-stat-val" style="color:var(--primary-red);">\${offer}</div><div class="mini-stat-lbl">Active Offer</div></div>
              <div class="mini-stat-card"><div class="mini-stat-val" style="color:var(--success);">\${stock || 'Available'}</div><div class="mini-stat-lbl">Stock Level</div></div>
            </div>
            <p style="font-size:12px; color:var(--text-sub);">Integrated with live POS store catalog. Stock levels synced every 15 minutes.</p>
          \`, 'Edit Product Specs', 'alert("Redirecting to Tenant Product Catalog Editor")');
        }

        // 16. Store Details & Live QR Code Modal
        async function openStoreDetailsModal(storeName) {
          openModal('🏬', storeName, 'Store Performance Telemetry & Live QR Code Stream', \`
            <div style="text-align:center; padding:16px;">
              <div style="font-size:14px; font-weight:700; margin-bottom:8px;">Live Store QR Code Stream</div>
              <img src="/api/brands/1/qr" style="width:160px; height:160px; border-radius:12px; border:1px solid var(--border);" alt="Store QR Code">
              <div style="font-size:11px; color:var(--text-sub); margin-top:8px;">Scan with mobile camera to test customer QR handoff flow.</div>
            </div>
          \`, 'Export Store Report', 'downloadReport()');
        }

        // Keyboard Shortcut Listener for ⌘K / Ctrl+K
        document.addEventListener('keydown', (e) => {
          if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            openSearchModal();
          }
        });

        // Multi-line Orders Status Chart
        document.addEventListener('DOMContentLoaded', () => {
          const ctx = document.getElementById('ordersChart').getContext('2d');
          
          const gradSales = ctx.createLinearGradient(0, 0, 0, 300);
          gradSales.addColorStop(0, 'rgba(16, 185, 129, 0.25)');
          gradSales.addColorStop(1, 'rgba(16, 185, 129, 0.0)');

          const gradOrders = ctx.createLinearGradient(0, 0, 0, 300);
          gradOrders.addColorStop(0, 'rgba(37, 99, 235, 0.25)');
          gradOrders.addColorStop(1, 'rgba(37, 99, 235, 0.0)');

          new Chart(ctx, {
            type: 'line',
            data: {
              labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
              datasets: [
                {
                  label: 'Sales',
                  data: [2500, 3100, 2000, 1800, 2400, 3200, 3500, 2800, 3000, 4200],
                  borderColor: '#10B981',
                  backgroundColor: gradSales,
                  fill: true,
                  tension: 0.4,
                  borderWidth: 3,
                  pointRadius: 3
                },
                {
                  label: 'Orders',
                  data: [1200, 1800, 3200, 2100, 1900, 2200, 2800, 2400, 2600, 3100],
                  borderColor: '#2563EB',
                  backgroundColor: gradOrders,
                  fill: true,
                  tension: 0.4,
                  borderWidth: 3,
                  pointRadius: 3
                },
                {
                  label: 'Returns',
                  data: [300, 400, 450, 380, 420, 390, 410, 350, 400, 480],
                  borderColor: '#F43F5E',
                  backgroundColor: 'transparent',
                  fill: false,
                  tension: 0.4,
                  borderWidth: 2,
                  pointRadius: 2,
                  borderDash: [5, 5]
                }
              ]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { display: false } },
              scales: {
                y: { grid: { color: '#F1F5F9' }, min: 0, max: 6000 },
                x: { grid: { display: false } }
              }
            }
          });
        });

        // Fetch Live Store Telemetry from /api/brands
        async function fetchLiveStoreData() {
          const tbody = document.getElementById('adminTableBody');
          try {
            const res = await fetch('/api/brands');
            if (!res.ok) throw new Error('Failed to fetch stores');
            const data = await res.json();
            const brands = data.brands || [];

            if (brands.length === 0) {
              tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;">No store data available.</td></tr>';
              return;
            }

            tbody.innerHTML = brands.map(b => {
              const visitors = Math.floor(b.final_score * 850) + 140;
              const orders = Math.floor(visitors * 0.19);
              const reservations = Math.floor(visitors * 0.07);
              const convRate = ((orders / visitors) * 100).toFixed(1) + '%';
              const revenue = '₹' + (orders * 3400 + reservations * 1200).toLocaleString();
              const statusClass = b.tier_priority === 1 ? 'status-active' : 'status-busy';
              const statusText = b.tier_priority === 1 ? 'Peak POS' : 'Active';

              return \`
                <tr>
                  <td><strong>\${b.name}</strong></td>
                  <td>\${b.floor} Floor</td>
                  <td>\${visitors}</td>
                  <td>\${orders}</td>
                  <td>\${reservations}</td>
                  <td><strong>\${convRate}</strong></td>
                  <td>\${revenue}</td>
                  <td><span class="status-pill \${statusClass}">\${statusText}</span></td>
                  <td><button class="btn-view" onclick="openStoreDetailsModal('\${b.name}')">View Details</button></td>
                </tr>
              \`;
            }).join('');
          } catch (err) {
            tbody.innerHTML = '<tr><td colspan="9" style="text-align:center; color:#EF4444;">❌ Database Telemetry Offline</td></tr>';
          }
        }

        function downloadReport() {
          const csvContent = "data:text/csv;charset=utf-8,Branch,Store,Sales,Orders,Visitors\\nPhoenix Marketcity,Nike,₹145000,256,1420\\nPhoenix Marketcity,Starbucks,₹98500,310,1280\\nPhoenix Marketcity,Zara,₹245000,140,980";
          const encodedUri = encodeURI(csvContent);
          const link = document.createElement("a");
          link.setAttribute("href", encodedUri);
          link.setAttribute("download", "AXIONIX_Retail_Performance_Report.csv");
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);

          openModal('📥', 'Report Downloaded Successfully', 'AXIONIX_Retail_Performance_Report.csv', \`
            <div style="text-align:center; padding:12px;">
              <div style="font-size:42px; margin-bottom:8px;">📄</div>
              <div style="font-weight:700; font-size:15px; color:var(--success);">Export Complete</div>
              <div style="font-size:12px; color:var(--text-sub); margin-top:4px;">The retail telemetry report has been downloaded to your computer.</div>
            </div>
          \`);
        }

        fetchLiveStoreData();
      </script>
    </body>
    </html>
  `);
});

// Health check endpoint

// Health check endpoint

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
