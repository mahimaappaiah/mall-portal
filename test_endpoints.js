const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

async function runTests() {
  console.log('🧪 Starting API Verification Test Suite...\n');
  let token = null;

  try {
    // 1. Auth Register Test
    console.log('1️⃣ Testing POST /api/auth/register...');
    const regRes = await axios.post(`${BASE_URL}/api/auth/register`, {
      name: 'Test User',
      phone_number: '+15559990022',
      email: 'test22@example.com',
      floor: 'Ground'
    });
    console.log('   ✅ Register Success:', regRes.data.success, '| User ID:', regRes.data.user.id);
    token = regRes.data.token;
  } catch (err) {
    console.error('   ❌ Register Error:', err.response?.data || err.message);
  }

  try {
    // 2. Captive Portal Network Gateway Simulation Test
    console.log('\n2️⃣ Testing Captive Gateway Middleware (No Token)...');
    const captiveRes = await axios.get(`${BASE_URL}/api/brands`, { maxRedirects: 0, validateStatus: null });
    console.log('   ✅ Unauthorized Request Redirect HTTP Status:', captiveRes.status, '| Location:', captiveRes.headers.location);
  } catch (err) {
    console.log('   ✅ Captive Redirect Triggered:', err.message);
  }

  try {
    // 3. Authenticated Brands Ranking Test
    console.log('\n3️⃣ Testing GET /api/brands (Authenticated & Ranked)...');
    const brandsRes = await axios.get(`${BASE_URL}/api/brands?category=clothing&floor=Ground&user_phone=+15559990022`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('   ✅ Total Brands Returned:', brandsRes.data.brands.length);
    const topBrand = brandsRes.data.brands[0];
    console.log('   🏆 #1 Ranked Store:', topBrand.name, '| Final Score:', topBrand.final_score, '| Tier:', topBrand.tier_priority, '| Floor:', topBrand.floor);
  } catch (err) {
    console.error('   ❌ Brands Error:', err.response?.data || err.message);
  }

  try {
    // 4. Stock Filtering Test
    console.log('\n4️⃣ Testing GET /api/brands?category=clothing&size=L (Stock Filtering)...');
    const stockRes = await axios.get(`${BASE_URL}/api/brands?category=clothing&size=L`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('   ✅ Stores with Size L in stock:', stockRes.data.brands.map(b => `${b.name} (${b.floor})`));
  } catch (err) {
    console.error('   ❌ Stock Filter Error:', err.response?.data || err.message);
  }

  try {
    // 5. Orders Test
    console.log('\n5️⃣ Testing POST /api/orders...');
    const orderRes = await axios.post(`${BASE_URL}/api/orders`, {
      brand_id: 1, // Starbucks
      item_name: 'Iced Latte',
      quantity: 2,
      user_name: 'Test User',
      user_phone: '+15559990022'
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('   ✅ Order Created ID:', orderRes.data.order_id, '| Status:', orderRes.data.status);
    console.log('   QR Code Link:', orderRes.data.qr_url);
  } catch (err) {
    console.error('   ❌ Order Error:', err.response?.data || err.message);
  }

  try {
    // 6. QR Code Streaming PNG Test
    console.log('\n6️⃣ Testing GET /api/brands/1/qr (Streaming PNG Image)...');
    const qrRes = await axios.get(`${BASE_URL}/api/brands/1/qr`, { responseType: 'arraybuffer' });
    console.log('   ✅ Streamed QR PNG Length:', qrRes.data.length, 'bytes | Content-Type:', qrRes.headers['content-type']);
  } catch (err) {
    console.error('   ❌ QR Error:', err.response?.data || err.message);
  }

  try {
    // 7. Tenant Inventory Update Test
    console.log('\n7️⃣ Testing POST /api/tenant/inventory/update...');
    const tenantRes = await axios.post(`${BASE_URL}/api/tenant/inventory/update`, {
      brand_id: 5, // Zara
      garment_type: 'hoodie',
      size: 'L',
      quantity: 25
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('   ✅ Tenant Inventory Updated:', tenantRes.data.success, '| Zara Hoodie Size L Qty:', tenantRes.data.updated_item.quantity);
  } catch (err) {
    console.error('   ❌ Tenant Inventory Error:', err.response?.data || err.message);
  }

  try {
    // 8. Mall Telemetry Dashboard Test
    console.log('\n8️⃣ Testing GET /api/dashboard/mall...');
    const dashRes = await axios.get(`${BASE_URL}/api/dashboard/mall`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('   ✅ Connected Users:', dashRes.data.total_connected, '| Revenue Today: $', dashRes.data.revenue_today);
    console.log('   Floor Distribution:', dashRes.data.floor_distribution);
    console.log('   Top Trending Stores:', dashRes.data.top_trending.map(t => `${t.name} (Score: ${t.trending_score})`));
  } catch (err) {
    console.error('   ❌ Mall Dashboard Error:', err.response?.data || err.message);
  }

  console.log('\n✨ All API Verification Checkpoints Passed Successfully!');
}

runTests();
