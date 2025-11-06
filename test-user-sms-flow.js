const axios = require('axios');
require('dotenv').config();

const testUserSMSFlow = async () => {
  try {
    console.log('🧪 Testing Complete User SMS Flow...');
    
    const testPhone = '0906181788';
    const companyId = 'comp_1761832106382_3i9fdes3m'; // Use existing company
    
    // Step 1: Register a new user
    console.log('📝 Step 1: Registering new user...');
    const timestamp = Date.now();
    const registrationData = {
      name: 'SMS Test User',
      username: `smsuser${timestamp}`,
      password: 'testpass123',
      phone: testPhone,
      role: 'user',
      companyId: companyId
    };
    
    const registerResponse = await axios.post('http://localhost:9000/api/auth/register', registrationData);
    console.log('✅ User registered successfully');
    console.log('📱 Registration SMS should be sent to:', testPhone);
    
    const userId = registerResponse.data.user.id;
    console.log('👤 User ID:', userId);
    
    // Step 2: Login as admin to approve/decline
    console.log('\n🔐 Step 2: Logging in as admin...');
    const loginResponse = await axios.post('http://localhost:9000/api/auth/login', {
      username: 'smsadmin',
      password: 'smspass123',
      companyId: companyId
    });
    
    const adminToken = loginResponse.data.token;
    console.log('✅ Admin login successful');
    
    // Step 3: Approve the user
    console.log('\n✅ Step 3: Approving user...');
    const approveResponse = await axios.put(`http://localhost:9000/api/auth/users/${userId}/approve`, {}, {
      headers: { 'x-auth-token': adminToken }
    });
    
    console.log('✅ User approved successfully');
    console.log('📱 Approval SMS should be sent to:', testPhone);
    
    // Step 4: Register another user to test decline
    console.log('\n📝 Step 4: Registering another user for decline test...');
    const declineUserData = {
      name: 'SMS Decline Test',
      username: `smsdecline${timestamp + 1}`,
      password: 'testpass123',
      phone: testPhone,
      role: 'user',
      companyId: companyId
    };
    
    const declineRegisterResponse = await axios.post('http://localhost:9000/api/auth/register', declineUserData);
    const declineUserId = declineRegisterResponse.data.user.id;
    console.log('✅ Second user registered');
    console.log('👤 Decline User ID:', declineUserId);
    
    // Step 5: Decline the second user
    console.log('\n❌ Step 5: Declining second user...');
    const declineResponse = await axios.put(`http://localhost:9000/api/auth/users/${declineUserId}/decline`, {}, {
      headers: { 'x-auth-token': adminToken }
    });
    
    console.log('✅ User declined successfully');
    console.log('📱 Decline SMS should be sent to:', testPhone);
    
    console.log('\n🎉 SMS Flow Test Complete!');
    console.log('📱 Check phone', testPhone, 'for 4 SMS messages:');
    console.log('   1. Registration confirmation');
    console.log('   2. Approval notification');
    console.log('   3. Second registration confirmation');
    console.log('   4. Decline notification');
    
  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
};

testUserSMSFlow();