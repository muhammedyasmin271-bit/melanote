const mongoose = require('mongoose');
const { sendCompanyAdminSMS } = require('./services/smsService');
require('dotenv').config();

const testCompanyAdminSMS = async () => {
  try {
    console.log('🧪 Testing Company Admin SMS Notification...');
    
    // Test data
    const testPhone = '0906181788'; // Replace with your test phone number
    const companyData = {
      companyId: 'comp_test_123456789',
      companyName: 'Test Company Ltd',
      companyUrl: 'http://localhost:3000/login?company=comp_test_123456789',
      username: 'testadmin',
      password: 'testpass123'
    };
    
    console.log('📱 Sending SMS to:', testPhone);
    console.log('📋 Company Data:', companyData);
    
    const result = await sendCompanyAdminSMS(testPhone, companyData);
    
    if (result.success) {
      console.log('✅ SMS sent successfully!');
      console.log('📊 Result:', result);
    } else {
      console.log('❌ SMS failed:', result.message);
    }
    
  } catch (error) {
    console.error('❌ Test error:', error);
  }
};

testCompanyAdminSMS();