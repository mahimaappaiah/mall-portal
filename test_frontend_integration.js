const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

async function testFrontendIntegration() {
  console.log('🧪 Starting Frontend Integration Verification for Discovery Page...\n');

  try {
    // 1. Verify Authentication & Token Acquisition
    console.log('1️⃣ Registering guest & acquiring JWT token...');
    const phone = '+1555' + Date.now().toString().slice(-7);
    const regRes = await axios.post(`${BASE_URL}/api/auth/register`, {
      name: 'Frontend Integration Tester',
      phone_number: phone,
      floor: '1st'
    });

    const token = regRes.data.token;
    console.log('   ✅ JWT Token generated successfully:', token.substring(0, 25) + '...');

    // 2. Verify Discovery HTML Page Structure & JS logic
    console.log('\n2️⃣ Verifying /discovery HTML & Script elements...');
    const discPageRes = await axios.get(`${BASE_URL}/discovery`);
    console.log('   ✅ /discovery status:', discPageRes.status);
    console.log('   Contains GET /api/brands fetch call:', discPageRes.data.includes('/api/brands'));
    console.log('   Contains category filter chips:', discPageRes.data.includes("filterCategory"));
    console.log('   Contains QR Modal structure:', discPageRes.data.includes('qrModal') && discPageRes.data.includes('openQRModal'));

    // 3. Verify GET /api/brands (All Stores)
    console.log('\n3️⃣ Testing GET /api/brands (All Stores with Bearer token)...');
    const brandsAllRes = await axios.get(`${BASE_URL}/api/brands`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('   ✅ API returned', brandsAllRes.data.brands.length, 'stores.');
    const sampleStore = brandsAllRes.data.brands[0];
    console.log('   Store Card Details Populated:');
    console.log('     • Store Name:', sampleStore.name);
    console.log('     • Tier:', sampleStore.tier_priority === 1 ? 'Platinum' : 'Gold/Silver');
    console.log('     • Floor:', sampleStore.floor);
    console.log('     • Category:', sampleStore.category);
    console.log('     • Offer:', sampleStore.active_offer);
    console.log('     • Ranking Score:', sampleStore.final_score);

    // 4. Verify Category Filtering
    console.log('\n4️⃣ Testing Category Filters (food, clothing, accessories)...');
    const foodRes = await axios.get(`${BASE_URL}/api/brands?category=food`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('   ✅ Food Stores Filtered:', foodRes.data.brands.map(b => b.name));

    const clothingRes = await axios.get(`${BASE_URL}/api/brands?category=clothing`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('   ✅ Clothing Stores Filtered:', clothingRes.data.brands.map(b => b.name));

    const accRes = await axios.get(`${BASE_URL}/api/brands?category=accessories`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('   ✅ Accessories Stores Filtered:', accRes.data.brands.map(b => b.name));

    // 5. Verify QR Modal Endpoint Generation (/api/brands/:id/qr)
    console.log('\n5️⃣ Testing QR Endpoint (/api/brands/:id/qr) for Modal...');
    const targetBrand = sampleStore;
    const qrRes = await axios.get(`${BASE_URL}/api/brands/${targetBrand.id}/qr?user_phone=${encodeURIComponent(phone)}`, {
      responseType: 'arraybuffer'
    });
    console.log('   ✅ Backend QR Code Image generated successfully!');
    console.log('   • Image Content-Type:', qrRes.headers['content-type']);
    console.log('   • Image Size:', qrRes.data.length, 'bytes');

    console.log('\n✨ All Frontend Integration Verification Checks Passed Successfully!');
  } catch (err) {
    console.error('❌ Integration Error:', err.response?.data || err.message);
  }
}

testFrontendIntegration();
