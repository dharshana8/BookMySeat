import axios from 'axios';

async function testAPI() {
  try {
    console.log('🔍 TESTING API ENDPOINTS...\n');
    
    const API = 'http://localhost:5000';
    
    // Test 1: Get all buses
    console.log('1. Testing GET /api/buses (all buses)');
    try {
      const allBuses = await axios.get(`${API}/api/buses`);
      console.log(`   ✅ Success: ${allBuses.data.length} buses returned`);
    } catch (err) {
      console.log(`   ❌ Error: ${err.message}`);
      if (err.code === 'ECONNREFUSED') {
        console.log('   🚨 Server is not running! Start the server first.');
        return;
      }
    }
    
    // Test 2: Search with parameters
    console.log('\n2. Testing search with parameters');
    try {
      const searchParams = {
        from: 'Mumbai',
        to: 'Pune', 
        date: '2026-01-31'
      };
      
      const searchResult = await axios.get(`${API}/api/buses`, { params: searchParams });
      console.log(`   ✅ Search Success: ${searchResult.data.length} buses found`);
      
      if (searchResult.data.length > 0) {
        console.log('   First result:');
        const bus = searchResult.data[0];
        console.log(`   - ${bus.name}: ${bus.from} → ${bus.to}`);
        console.log(`   - Departure: ${new Date(bus.departure).toLocaleString()}`);
      }
    } catch (err) {
      console.log(`   ❌ Search Error: ${err.message}`);
    }
    
    // Test 3: Test different search terms
    console.log('\n3. Testing case sensitivity');
    try {
      const caseTest = await axios.get(`${API}/api/buses`, { 
        params: { from: 'mumbai', to: 'pune', date: '2026-01-31' }
      });
      console.log(`   ✅ Lowercase search: ${caseTest.data.length} buses found`);
    } catch (err) {
      console.log(`   ❌ Case test error: ${err.message}`);
    }
    
    console.log('\n✅ API TEST COMPLETE');
    
  } catch (error) {
    console.error('❌ Test Error:', error.message);
  }
}

testAPI();