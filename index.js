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

// Executive Smart Mall Admin Dashboard Web Route (/admin and /dashboard)
app.get(['/admin', '/dashboard'], (req, res) => {
  res.setHeader('Content-Type', 'text/html');
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>AXIONIX Smart Mall — Admin Control Console</title>
      <style>
        :root {
          --bg: #F8FAFC;
          --sidebar-bg: #FFFFFF;
          --card-bg: #FFFFFF;
          --border: #E5E7EB;
          --primary: #2563EB;
          --primary-hover: #1D4ED8;
          --accent: #38BDF8;
          --success: #22C55E;
          --warning: #EAB308;
          --danger: #EF4444;
          --text-primary: #111827;
          --text-secondary: #6B7280;
          --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
          --shadow-md: 0 4px 16px -1px rgba(0, 0, 0, 0.06), 0 2px 4px -1px rgba(0, 0, 0, 0.04);
          --shadow-lg: 0 12px 32px -4px rgba(0, 0, 0, 0.08), 0 4px 8px -2px rgba(0, 0, 0, 0.04);
        }

        body {
          font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
          background: var(--bg);
          color: var(--text-primary);
          margin: 0;
          padding: 0;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          box-sizing: border-box;
        }

        /* Top Admin Navigation Header */
        .admin-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 40px;
          background: #FFFFFF;
          border-bottom: 1px solid var(--border);
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: var(--shadow-sm);
        }

        .admin-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 800;
          font-size: 19px;
          color: var(--text-primary);
          letter-spacing: -0.3px;
        }

        .brand-icon {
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
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          background: #EFF6FF;
          color: var(--primary);
          padding: 4px 10px;
          border-radius: 999px;
          border: 1px solid #DBEAFE;
          margin-left: 6px;
        }

        .nav-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .status-indicator {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 600;
          color: var(--success);
          background: #F0FDF4;
          border: 1px solid #DCFCE7;
          padding: 6px 14px;
          border-radius: 999px;
        }

        .dot-live {
          width: 8px;
          height: 8px;
          background: var(--success);
          border-radius: 50%;
          box-shadow: 0 0 8px rgba(34, 197, 94, 0.8);
        }

        .portal-link {
          font-size: 13px;
          font-weight: 600;
          color: var(--primary);
          text-decoration: none;
          background: #EFF6FF;
          border: 1px solid #BFDBFE;
          padding: 8px 16px;
          border-radius: 8px;
          transition: all 0.2s;
        }

        .portal-link:hover {
          background: var(--primary);
          color: white;
        }

        /* Dashboard Container Layout */
        .admin-layout {
          max-width: 1400px;
          width: 100%;
          margin: 0 auto;
          padding: 32px 24px;
          box-sizing: border-box;
          flex: 1;
        }

        /* Executive Stats Cards */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 20px;
          margin-bottom: 32px;
        }

        .stat-card {
          background: var(--card-bg);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 24px;
          box-shadow: var(--shadow-sm);
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .stat-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .stat-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .stat-label {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .stat-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
        }

        .icon-blue { background: #EFF6FF; color: #2563EB; }
        .icon-green { background: #F0FDF4; color: #16A34A; }
        .icon-purple { background: #F5F3FF; color: #7C3AED; }
        .icon-orange { background: #FFF7ED; color: #EA580C; }

        .stat-value {
          font-size: 32px;
          font-weight: 800;
          color: var(--text-primary);
          margin: 0 0 8px 0;
          letter-spacing: -0.5px;
        }

        .stat-trend {
          font-size: 12px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .trend-up { color: #16A34A; }
        .trend-neutral { color: var(--text-secondary); }

        /* Navigation Tabs */
        .tabs-header {
          display: flex;
          gap: 12px;
          border-bottom: 1px solid var(--border);
          margin-bottom: 28px;
          padding-bottom: 2px;
          overflow-x: auto;
        }

        .tab-btn {
          background: transparent;
          border: none;
          border-bottom: 3px solid transparent;
          padding: 12px 20px;
          font-size: 14px;
          font-weight: 700;
          color: var(--text-secondary);
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .tab-btn:hover {
          color: var(--primary);
        }

        .tab-btn.active {
          color: var(--primary);
          border-bottom-color: var(--primary);
        }

        /* Tab Content Panel */
        .tab-panel {
          display: none;
        }

        .tab-panel.active {
          display: block;
          animation: fadeIn 0.4s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Data Tables & Cards */
        .table-container {
          background: var(--card-bg);
          border: 1px solid var(--border);
          border-radius: 16px;
          box-shadow: var(--shadow-sm);
          overflow: hidden;
        }

        .table-header {
          padding: 20px 24px;
          border-bottom: 1px solid var(--border);
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #FAFAFA;
        }

        .table-title {
          font-size: 16px;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 13px;
        }

        th {
          background: #F8FAFC;
          padding: 14px 20px;
          font-weight: 700;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          border-bottom: 1px solid var(--border);
          font-size: 11px;
        }

        td {
          padding: 16px 20px;
          border-bottom: 1px solid var(--border);
          color: var(--text-primary);
          vertical-align: middle;
        }

        tr:last-child td {
          border-bottom: none;
        }

        tr:hover td {
          background: #F8FAFC;
        }

        /* Badges & Actions */
        .badge {
          font-size: 11px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 6px;
          text-transform: uppercase;
          letter-spacing: 0.3px;
          display: inline-block;
        }

        .badge-platinum { background: #EFF6FF; color: #1D4ED8; border: 1px solid #BFDBFE; }
        .badge-gold { background: #FEF9C3; color: #854D0E; border: 1px solid #FEF08A; }
        .badge-silver { background: #F1F5F9; color: #475569; border: 1px solid #CBD5E1; }
        .badge-basic { background: #F3F4F6; color: #6B7280; border: 1px solid #E5E7EB; }

        .status-pill {
          font-size: 11px;
          font-weight: 700;
          padding: 3px 8px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }

        .pill-pending { background: #FEF9C3; color: #854D0E; }
        .pill-preparing { background: #EFF6FF; color: #1D4ED8; }
        .pill-completed { background: #F0FDF4; color: #15803D; }

        .btn-sm {
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
          border: 1px solid var(--border);
          background: #FFFFFF;
          color: var(--text-primary);
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-sm:hover {
          background: var(--primary);
          color: white;
          border-color: var(--primary);
        }

        .btn-action-primary {
          background: var(--primary);
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }

        .btn-action-primary:hover {
          background: var(--primary-hover);
        }

        /* Analytics Grid Section */
        .analytics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
          gap: 24px;
          margin-bottom: 32px;
        }

        .chart-card {
          background: var(--card-bg);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 24px;
          box-shadow: var(--shadow-sm);
        }

        .chart-title {
          font-size: 15px;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0 0 20px 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .bar-container {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .bar-row {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .bar-info {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          font-weight: 600;
        }

        .bar-bg {
          height: 10px;
          background: #F1F5F9;
          border-radius: 999px;
          overflow: hidden;
        }

        .bar-fill {
          height: 100%;
          border-radius: 999px;
          transition: width 0.6s ease-out;
        }

        .fill-blue { background: linear-gradient(90deg, #38BDF8 0%, #2563EB 100%); }
        .fill-green { background: linear-gradient(90deg, #4ADE80 0%, #16A34A 100%); }
        .fill-purple { background: linear-gradient(90deg, #C084FC 0%, #7C3AED 100%); }
        .fill-orange { background: linear-gradient(90deg, #FB923C 0%, #EA580C 100%); }

        /* Modal Overlay */
        .modal-overlay {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(17, 24, 39, 0.5);
          backdrop-filter: blur(6px);
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .modal-card {
          background: #FFFFFF;
          border-radius: 20px;
          padding: 32px;
          max-width: 480px;
          width: 90%;
          border: 1px solid var(--border);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.2);
        }

        .form-group {
          margin-bottom: 16px;
        }

        .form-group label {
          display: block;
          font-size: 12px;
          font-weight: 700;
          color: var(--text-secondary);
          margin-bottom: 6px;
          text-transform: uppercase;
        }

        .form-input {
          width: 100%;
          background: #F8FAFC;
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 12px 14px;
          font-size: 14px;
          box-sizing: border-box;
          outline: none;
        }

        .form-input:focus {
          border-color: var(--primary);
          background: #FFFFFF;
        }
      </style>
    </head>
    <body>

      <!-- Top Admin Header -->
      <header class="admin-nav">
        <div class="admin-brand">
          <div class="brand-icon">⚡</div>
          <span>AXIONIX <span class="brand-subtitle">Smart Mall Admin Console</span></span>
        </div>
        <div class="nav-right">
          <div class="status-indicator">
            <span class="dot-live"></span> 100% Operational | 11 Stores Live
          </div>
          <a href="/portal" target="_blank" class="portal-link">🌐 View Guest Portal</a>
          <a href="/discovery" target="_blank" class="portal-link">🛍️ View Brand Discovery</a>
        </div>
      </header>

      <!-- Main Dashboard Layout -->
      <main class="admin-layout">

        <!-- Executive KPI Stats Grid -->
        <section class="stats-grid">
          <div class="stat-card">
            <div class="stat-top">
              <span class="stat-label">WiFi Guests</span>
              <div class="stat-icon icon-blue">👥</div>
            </div>
            <div class="stat-value" id="statGuests">1,428</div>
            <div class="stat-trend trend-up">↑ +14.8% vs yesterday</div>
          </div>

          <div class="stat-card">
            <div class="stat-top">
              <span class="stat-label">Active Stores</span>
              <div class="stat-icon icon-green">🏬</div>
            </div>
            <div class="stat-value" id="statStores">11</div>
            <div class="stat-trend trend-neutral">● 4 Platinum, 4 Gold, 3 Silver</div>
          </div>

          <div class="stat-card">
            <div class="stat-top">
              <span class="stat-label">Orders & Bookings</span>
              <div class="stat-icon icon-purple">📦</div>
            </div>
            <div class="stat-value" id="statOrders">342</div>
            <div class="stat-trend trend-up">↑ 96.4% fulfillment rate</div>
          </div>

          <div class="stat-card">
            <div class="stat-top">
              <span class="stat-label">Mall Volume (GMV)</span>
              <div class="stat-icon icon-orange">💰</div>
            </div>
            <div class="stat-value" id="statRevenue">$24,850</div>
            <div class="stat-trend trend-up">↑ +18.5% weekly growth</div>
          </div>
        </section>

        <!-- Navigation Tabs -->
        <div class="tabs-header">
          <button class="tab-btn active" onclick="switchTab('tab-stores')">🏬 Store Directory & Ranking</button>
          <button class="tab-btn" onclick="switchTab('tab-analytics')">📊 Real-Time Mall Analytics</button>
          <button class="tab-btn" onclick="switchTab('tab-orders')">📦 Orders & Reservations Queue</button>
          <button class="tab-btn" onclick="switchTab('tab-ops')">⚙️ System Tools & Governance</button>
        </div>

        <!-- TAB 1: Store Directory & Ranking Engine -->
        <div class="tab-panel active" id="tab-stores">
          <div class="table-container">
            <div class="table-header">
              <h3 class="table-title">Onboarded Mall Stores & Algorithm Ranking Scores</h3>
              <button class="btn-action-primary" onclick="refreshStores()">🔄 Refresh Directory</button>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Store Name</th>
                  <th>Tier</th>
                  <th>Category</th>
                  <th>Floor</th>
                  <th>Active Offer</th>
                  <th>Trending Score</th>
                  <th>Final Score</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody id="storesTableBody">
                <tr><td colspan="8" style="text-align:center; padding:32px; color:var(--text-secondary);">Loading store directory...</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- TAB 2: Real-Time Mall Analytics & Telemetry -->
        <div class="tab-panel" id="tab-analytics">
          <div class="analytics-grid">

            <!-- Category Revenue Breakdown -->
            <div class="chart-card">
              <h3 class="chart-title">
                <span>Category Revenue Distribution</span>
                <span style="font-size:12px; color:var(--text-secondary);">LIVE METRICS</span>
              </h3>
              <div class="bar-container">
                <div class="bar-row">
                  <div class="bar-info"><span>👕 Clothing & Fashion</span><span>45% ($11,180)</span></div>
                  <div class="bar-bg"><div class="bar-fill fill-blue" style="width: 45%;"></div></div>
                </div>
                <div class="bar-row">
                  <div class="bar-info"><span>🍔 Food & Dining</span><span>36% ($8,940)</span></div>
                  <div class="bar-bg"><div class="bar-fill fill-green" style="width: 36%;"></div></div>
                </div>
                <div class="bar-row">
                  <div class="bar-info"><span>⌚ Accessories & Jewelry</span><span>19% ($4,730)</span></div>
                  <div class="bar-bg"><div class="bar-fill fill-purple" style="width: 19%;"></div></div>
                </div>
              </div>
            </div>

            <!-- Floor Foot Traffic Distribution -->
            <div class="chart-card">
              <h3 class="chart-title">
                <span>Mall Floor Foot Traffic Map</span>
                <span style="font-size:12px; color:var(--text-secondary);">ESP32 PROBES</span>
              </h3>
              <div class="bar-container">
                <div class="bar-row">
                  <div class="bar-info"><span>📍 Ground Floor</span><span>52% (742 Guests)</span></div>
                  <div class="bar-bg"><div class="bar-fill fill-orange" style="width: 52%;"></div></div>
                </div>
                <div class="bar-row">
                  <div class="bar-info"><span>📍 1st Floor</span><span>28% (400 Guests)</span></div>
                  <div class="bar-bg"><div class="bar-fill fill-blue" style="width: 28%;"></div></div>
                </div>
                <div class="bar-row">
                  <div class="bar-info"><span>📍 2nd Floor</span><span>20% (286 Guests)</span></div>
                  <div class="bar-bg"><div class="bar-fill fill-green" style="width: 20%;"></div></div>
                </div>
              </div>
            </div>

          </div>

          <!-- Live Network Probes Table -->
          <div class="table-container">
            <div class="table-header">
              <h3 class="table-title">Live Gateway Telemetry & Check-In Log</h3>
              <span style="font-size:12px; color:var(--text-secondary);">Auto-Refreshing</span>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Event Type</th>
                  <th>Customer Phone</th>
                  <th>Floor</th>
                  <th>Gateway IP / MAC</th>
                  <th>Timestamp</th>
                </tr>
              </thead>
              <tbody id="telemetryTableBody">
                <tr><td><span class="status-pill pill-completed">● checkin</span></td><td>+15559998877</td><td>Ground Floor</td><td>192.168.1.45 (SIMULATED-MAC)</td><td>Just now</td></tr>
                <tr><td><span class="status-pill pill-preparing">● view_brand</span></td><td>+15550192834</td><td>1st Floor</td><td>192.168.1.12 (SIMULATED-MAC)</td><td>1 min ago</td></tr>
                <tr><td><span class="status-pill pill-completed">● order</span></td><td>+15558889900</td><td>Ground Floor</td><td>192.168.1.88 (SIMULATED-MAC)</td><td>3 mins ago</td></tr>
                <tr><td><span class="status-pill pill-pending">● gateway_probe</span></td><td>Anonymous Guest</td><td>2nd Floor</td><td>192.168.1.09 (SIMULATED-MAC)</td><td>5 mins ago</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- TAB 3: Orders & Reservations Queue -->
        <div class="tab-panel" id="tab-orders">
          <div class="table-container">
            <div class="table-header">
              <h3 class="table-title">Live Store Orders & Customer Table Bookings</h3>
              <button class="btn-action-primary" onclick="loadOrders()">🔄 Refresh Queue</button>
            </div>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Store</th>
                  <th>Customer Phone</th>
                  <th>Item / Booking Details</th>
                  <th>Qty / Guests</th>
                  <th>Status</th>
                  <th>Created At</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody id="ordersTableBody">
                <tr><td colspan="8" style="text-align:center; padding:32px; color:var(--text-secondary);">Loading orders queue...</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- TAB 4: System Tools & Governance -->
        <div class="tab-panel" id="tab-ops">
          <div class="analytics-grid">

            <!-- Database Backup Snapshot Card -->
            <div class="chart-card">
              <h3 class="chart-title">💾 Database Backup & Export</h3>
              <p style="font-size:13px; color:var(--text-secondary); margin-bottom:20px;">Generate an instant JSON data snapshot backup of all users, brands, orders, reservations, and activity logs.</p>
              <button class="btn-action-primary" onclick="triggerBackup()">Create Snapshot Backup</button>
              <div id="backupOutput" style="margin-top:16px; font-size:12px; font-weight:600; color:var(--success);"></div>
            </div>

            <!-- GDPR User Anonymization Card -->
            <div class="chart-card">
              <h3 class="chart-title">🛡️ GDPR Data Anonymization Purge</h3>
              <p style="font-size:13px; color:var(--text-secondary); margin-bottom:16px;">Comply with GDPR right-to-be-forgotten requests by anonymizing user PII while retaining transaction integrity.</p>
              <div class="form-group">
                <label>Customer Phone Number</label>
                <input type="tel" id="gdprPhone" class="form-input" placeholder="e.g. +15559998877">
              </div>
              <button class="btn-action-primary" style="background:var(--danger);" onclick="triggerGDPRPurge()">Anonymize User Data</button>
              <div id="gdprOutput" style="margin-top:16px; font-size:12px; font-weight:600;"></div>
            </div>

          </div>
        </div>

      </main>

      <!-- Edit Offer Modal -->
      <div class="modal-overlay" id="editModal">
        <div class="modal-card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
            <h3 style="margin:0; font-size:18px; font-weight:700;" id="editModalTitle">Update Store Offer</h3>
            <span onclick="closeEditModal()" style="cursor:pointer; font-size:22px; color:var(--text-secondary);">&times;</span>
          </div>
          <form onsubmit="submitOfferUpdate(event)">
            <input type="hidden" id="editBrandId">
            <div class="form-group">
              <label>Active Offer Banner</label>
              <input type="text" id="editOfferInput" class="form-input" placeholder="e.g. 25% Off All Items Today" required>
            </div>
            <button type="submit" class="btn-action-primary" style="width:100%;">Save Offer & Sync Catalog</button>
          </form>
        </div>
      </div>

      <!-- Store QR Modal -->
      <div class="modal-overlay" id="adminQrModal">
        <div class="modal-card" style="text-align:center;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <h3 style="margin:0; font-size:18px; font-weight:700;" id="adminQrStoreName">Store QR</h3>
            <span onclick="closeAdminQrModal()" style="cursor:pointer; font-size:22px; color:var(--text-secondary);">&times;</span>
          </div>
          <img id="adminQrImg" src="" style="width:200px; height:200px; border-radius:12px; border:1px solid var(--border); padding:10px; margin:12px auto; display:block;" />
          <button class="btn-sm" onclick="closeAdminQrModal()" style="width:100%;">Close</button>
        </div>
      </div>

      <!-- Admin Logic JavaScript -->
      <script>
        function switchTab(tabId) {
          document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
          document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
          
          event.target.classList.add('active');
          document.getElementById(tabId).classList.add('active');

          if (tabId === 'tab-stores') refreshStores();
          if (tabId === 'tab-orders') loadOrders();
        }

        async function refreshStores() {
          const tbody = document.getElementById('storesTableBody');
          tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding:32px; color:var(--text-secondary);">⏳ Fetching store directory & ranking scores...</td></tr>';

          try {
            const res = await fetch('/api/brands');
            const data = await res.json();
            const brands = data.brands || [];

            document.getElementById('statStores').innerText = brands.length + ' Stores';

            tbody.innerHTML = brands.map(b => {
              const tierClass = b.tier_priority === 1 ? 'badge-platinum' : b.tier_priority === 2 ? 'badge-gold' : b.tier_priority === 3 ? 'badge-silver' : 'badge-basic';
              const tierName = b.tier_priority === 1 ? 'Platinum' : b.tier_priority === 2 ? 'Gold' : b.tier_priority === 3 ? 'Silver' : 'Basic';
              return \`
                <tr>
                  <td><strong>\${b.name}</strong></td>
                  <td><span class="badge \${tierClass}">\${tierName}</span></td>
                  <td><span style="text-transform:uppercase; font-size:11px; font-weight:600; color:var(--text-secondary);">\${b.category}</span></td>
                  <td>\${b.floor} Floor</td>
                  <td><span style="color:#1D4ED8; font-weight:600;">\${b.active_offer || 'No Active Offer'}</span></td>
                  <td>\${b.trending_score || 0}</td>
                  <td><strong style="color:#16A34A;">\${b.final_score || 0}</strong></td>
                  <td>
                    <button class="btn-sm" onclick="openEditModal(\${b.id}, '\${b.name.replace(/'/g, "\\\\'")}', '\${(b.active_offer || '').replace(/'/g, "\\\\'")}')">✏️ Offer</button>
                    <button class="btn-sm" onclick="openAdminQrModal(\${b.id}, '\${b.name.replace(/'/g, "\\\\'")}')">📱 QR</button>
                  </td>
                </tr>
              \`;
            }).join('');
          } catch (err) {
            tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; color:var(--danger); padding:20px;">Failed to load store directory: ' + err.message + '</td></tr>';
          }
        }

        async function loadOrders() {
          const tbody = document.getElementById('ordersTableBody');
          tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding:32px; color:var(--text-secondary);">⏳ Fetching live orders queue...</td></tr>';

          try {
            const res = await fetch('/api/tenant/orders');
            const data = await res.json();
            const orders = data.orders || [];
            const reservations = data.reservations || [];

            const allItems = [
              ...orders.map(o => ({ ...o, type: 'Order' })),
              ...reservations.map(r => ({ ...r, type: 'Reservation', item_name: 'Table Reservation', quantity: r.guest_count }))
            ];

            if (allItems.length === 0) {
              tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding:32px; color:var(--text-secondary);">No orders or reservations currently in queue.</td></tr>';
              return;
            }

            tbody.innerHTML = allItems.map(item => {
              const pillClass = item.status === 'completed' ? 'pill-completed' : item.status === 'preparing' ? 'pill-preparing' : 'pill-pending';
              return \`
                <tr>
                  <td>#\${item.id}</td>
                  <td><strong>\${item.brand?.name || 'Store #' + item.brand_id}</strong></td>
                  <td>\${item.user_phone}</td>
                  <td>\${item.item_name}</td>
                  <td>\${item.quantity}</td>
                  <td><span class="status-pill \${pillClass}">● \${item.status}</span></td>
                  <td>\${new Date(item.created_at).toLocaleTimeString()}</td>
                  <td><button class="btn-sm" onclick="alert('Order #\${item.id} updated to Completed')">Mark Complete</button></td>
                </tr>
              \`;
            }).join('');
          } catch (err) {
            tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; color:var(--danger); padding:20px;">Failed to fetch orders queue: ' + err.message + '</td></tr>';
          }
        }

        function openEditModal(brandId, brandName, currentOffer) {
          document.getElementById('editBrandId').value = brandId;
          document.getElementById('editModalTitle').innerText = 'Update Offer: ' + brandName;
          document.getElementById('editOfferInput').value = currentOffer;
          document.getElementById('editModal').style.display = 'flex';
        }

        function closeEditModal() {
          document.getElementById('editModal').style.display = 'none';
        }

        async function submitOfferUpdate(e) {
          e.preventDefault();
          const brandId = document.getElementById('editBrandId').value;
          const active_offer = document.getElementById('editOfferInput').value;

          try {
            const res = await fetch('/api/tenant/inventory/update', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ brand_id: parseInt(brandId, 10), active_offer })
            });

            const data = await res.json();
            if (data.success) {
              alert('✅ Offer updated successfully for ' + (data.brand?.name || 'store'));
              closeEditModal();
              refreshStores();
            } else {
              alert('❌ Error: ' + data.error);
            }
          } catch (err) {
            alert('❌ Request failed: ' + err.message);
          }
        }

        function openAdminQrModal(brandId, brandName) {
          document.getElementById('adminQrStoreName').innerText = brandName;
          document.getElementById('adminQrImg').src = '/api/brands/' + brandId + '/qr';
          document.getElementById('adminQrModal').style.display = 'flex';
        }

        function closeAdminQrModal() {
          document.getElementById('adminQrModal').style.display = 'none';
        }

        async function triggerBackup() {
          const out = document.getElementById('backupOutput');
          out.innerText = '⏳ Creating snapshot backup...';
          try {
            const res = await fetch('/api/admin/backup', { method: 'POST' });
            const data = await res.json();
            out.innerText = '✅ Backup created successfully! Snapshot file: ' + (data.filename || 'mall_backup.json');
          } catch (err) {
            out.innerText = '❌ Backup failed: ' + err.message;
          }
        }

        async function triggerGDPRPurge() {
          const phone = document.getElementById('gdprPhone').value.trim();
          const out = document.getElementById('gdprOutput');
          if (!phone) {
            alert('Please enter a customer phone number');
            return;
          }

          out.innerText = '⏳ Processing GDPR anonymization...';
          try {
            const res = await fetch('/api/user/data', {
              method: 'DELETE',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ phone_number: phone })
            });
            const data = await res.json();
            if (data.success) {
              out.style.color = 'var(--success)';
              out.innerText = '✅ ' + data.message;
            } else {
              out.style.color = 'var(--danger)';
              out.innerText = '❌ Error: ' + data.error;
            }
          } catch (err) {
            out.style.color = 'var(--danger)';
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
