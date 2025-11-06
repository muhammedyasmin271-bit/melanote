const mongoose = require('mongoose');
const axios = require('axios');
require('dotenv').config();

const testCompanyCreation = async () => {
  try {
    console.log('🧪 Testing Complete Company Creation Flow with SMS...');
    
    // Connect to database to check results
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/notion-app');
    console.log('✅ Connected to MongoDB');
    
    // Test company data
    const companyData = {
      name: 'Test SMS Company',
      adminPhone: '0906181788', // Required field
      adminEmail: '', // Optional - testing without email
      subdomain: 'testsms',
      maxUsers: 25,
      maxStorage: 1073741824, // 1GB
      adminUsername: 'testsmsadmin',
      adminPassword: 'testpass123',
      logo: ''
    };
    
    console.log('📋 Company Data:', companyData);
    
    // First, create a super admin token (you'll need to replace this with actual login)
    console.log('⚠️  Note: You need to login as super admin first to get a valid token');
    console.log('   Use the login endpoint with username: adminadmin, password: 06827');
    console.log('   Then replace the token below with the actual JWT token');
    
    const token = 'YOUR_SUPER_ADMIN_JWT_TOKEN_HERE';
    
    if (token === 'YOUR_SUPER_ADMIN_JWT_TOKEN_HERE') {
      console.log('❌ Please update the token in this script with a valid super admin JWT token');
      console.log('   1. Login as super admin (adminadmin/06827)');
      console.log('   2. Copy the JWT token from the response');
      console.log('   3. Replace the token variable in this script');
      return;
    }
    
    // Make API call to create company
    const response = await axios.post('http://localhost:9000/api/admin/companies', companyData, {
      headers: {
        'x-auth-token': token,
        'Content-Type': 'application/json'
      }
    });
    
    console.log('✅ Company created successfully!');
    console.log('📊 Response:', response.data);
    console.log('📱 SMS should have been sent to:', companyData.adminPhone);
    
    // Verify in database
    const Company = require('./models/Company');
    const User = require('./models/User');
    
    const createdCompany = await Company.findOne({ companyId: response.data.company.companyId });
    const createdAdmin = await User.findOne({ username: companyData.adminUsername });
    
    console.log('🔍 Database Verification:');
    console.log('   Company:', createdCompany ? '✅ Found' : '❌ Not found');
    console.log('   Admin User:', createdAdmin ? '✅ Found' : '❌ Not found');
    
    if (createdCompany) {
      console.log('   Company Phone:', createdCompany.adminPhone);
      console.log('   Company Email:', createdCompany.adminEmail || 'Not provided');
    }
    
    if (createdAdmin) {
      console.log('   Admin Phone:', createdAdmin.phone);
      console.log('   Admin Email:', createdAdmin.email || 'Not provided');
    }
    
  } catch (error) {
    console.error('❌ Test error:', error.response?.data || error.message);
  } finally {
    mongoose.disconnect();
  }
};

testCompanyCreation();