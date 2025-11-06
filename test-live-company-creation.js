const axios = require('axios');
require('dotenv').config();

const testLiveCompanyCreation = async () => {
  try {
    console.log('🧪 Testing Live Company Creation with SMS...');
    
    // Step 1: Login as super admin
    console.log('🔐 Logging in as super admin...');
    const loginResponse = await axios.post('http://localhost:9000/api/auth/login', {
      username: 'adminadmin',
      password: '06827'
    });
    
    const token = loginResponse.data.token;
    console.log('✅ Super admin login successful');
    
    // Step 2: Create company with SMS notification
    console.log('🏢 Creating company with admin phone 0906181788...');
    
    const companyData = {
      name: 'SMS Test Company',
      adminPhone: '0906181788',
      adminEmail: 'test@example.com', // Optional
      subdomain: 'smstest',
      maxUsers: 25,
      maxStorage: 1073741824,
      adminUsername: 'smsadmin',
      adminPassword: 'smspass123'
    };
    
    const companyResponse = await axios.post('http://localhost:9000/api/admin/companies', companyData, {
      headers: {
        'x-auth-token': token,
        'Content-Type': 'application/json'
      }
    });
    
    console.log('✅ Company created successfully!');
    console.log('📊 Company ID:', companyResponse.data.company.companyId);
    console.log('👤 Admin Username:', companyResponse.data.adminUsername);
    console.log('🔗 Company URL:', companyResponse.data.companyLink);
    console.log('📱 SMS sent to: 0906181788');
    
    console.log('\n📋 Full Response:', JSON.stringify(companyResponse.data, null, 2));
    
  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
};

testLiveCompanyCreation();