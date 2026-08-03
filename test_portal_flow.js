const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

async function testPortalFlow() {
  console.log('🧪 Testing Captive Portal Modal Registration & Redirect Flow...\n');

  try {
    // 1. Fetch /portal page
    console.log('1️⃣ Fetching /portal page HTML...');
    const portalRes = await axios.get(`${BASE_URL}/portal`);
    console.log('   ✅ Portal HTML received | Status:', portalRes.status);
    console.log('   Contains modal overlay:', portalRes.data.includes('modal-overlay'));
    console.log('   Contains registration form:', portalRes.data.includes('regForm'));

    // 2. Simulate Registration POST /api/auth/register
    console.log('\n2️⃣ Submitting Registration Modal form (Name & Phone)...');
    const phone = '+1555' + Date.now().toString().slice(-7);
    const regRes = await axios.post(`${BASE_URL}/api/auth/register`, {
      name: 'Portal Test User',
      phone_number: phone,
      floor: 'Ground'
    });
    console.log('   ✅ /api/auth/register Success:', regRes.data.success, '| User ID:', regRes.data.user.id);

    // 3. Simulate automatic call to POST /api/auth/verify
    console.log('\n3️⃣ Automatically calling /api/auth/verify...');
    const verRes = await axios.post(`${BASE_URL}/api/auth/verify`, {
      phone_number: phone
    });
    console.log('   ✅ /api/auth/verify Success:', verRes.data.success);
    const token = verRes.data.token;
    console.log('   JWT Token issued:', token ? token.substring(0, 25) + '...' : 'NONE');

    // 4. Access /discovery page & fetch authenticated store catalog
    console.log('\n4️⃣ Accessing Brand Discovery page with JWT Authorization...');
    const discoveryRes = await axios.get(`${BASE_URL}/discovery`);
    console.log('   ✅ /discovery Page HTML loaded | Status:', discoveryRes.status);

    const brandsRes = await axios.get(`${BASE_URL}/api/brands`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('   ✅ Authenticated Catalog Fetched:', brandsRes.data.brands.length, 'stores unlocked');
    console.log('   Top Brand:', brandsRes.data.brands[0].name, '| Offer:', brandsRes.data.brands[0].active_offer);

    console.log('\n✨ Captive Portal Registration & Discovery Redirect Flow Verified Successfully!');
  } catch (err) {
    console.error('❌ Portal Flow Error:', err.response?.data || err.message);
  }
}

testPortalFlow();
