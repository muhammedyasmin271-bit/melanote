const { sendRegistrationSMS, sendApprovalSMS, sendDisapprovalSMS } = require('./services/smsService');
require('dotenv').config();

const testSMSNotifications = async () => {
  try {
    console.log('🧪 Testing SMS Notification Functions...');
    
    const testPhone = '0906181788';
    
    // Test 1: Registration SMS
    console.log('\n📝 Test 1: Registration SMS');
    const registrationResult = await sendRegistrationSMS(testPhone, {
      name: 'John Doe',
      username: 'johndoe',
      password: 'testpass123',
      companyName: 'Test Company Ltd'
    });
    
    if (registrationResult.success) {
      console.log('✅ Registration SMS sent successfully');
    } else {
      console.log('❌ Registration SMS failed:', registrationResult.message);
    }
    
    // Test 2: Approval SMS
    console.log('\n✅ Test 2: Approval SMS');
    const approvalResult = await sendApprovalSMS(testPhone, {
      name: 'John Doe',
      username: 'johndoe',
      password: 'testpass123',
      companyUrl: 'http://localhost:3000/login?company=comp_test_123'
    });
    
    if (approvalResult.success) {
      console.log('✅ Approval SMS sent successfully');
    } else {
      console.log('❌ Approval SMS failed:', approvalResult.message);
    }
    
    // Test 3: Disapproval SMS
    console.log('\n❌ Test 3: Disapproval SMS');
    const disapprovalResult = await sendDisapprovalSMS(testPhone, {
      name: 'John Doe',
      companyName: 'Test Company Ltd'
    });
    
    if (disapprovalResult.success) {
      console.log('✅ Disapproval SMS sent successfully');
    } else {
      console.log('❌ Disapproval SMS failed:', disapprovalResult.message);
    }
    
    console.log('\n🎉 SMS Notification Tests Complete!');
    console.log('📱 Check phone', testPhone, 'for 3 SMS messages:');
    console.log('   1. Registration confirmation');
    console.log('   2. Approval notification with login details');
    console.log('   3. Disapproval notification');
    
  } catch (error) {
    console.error('❌ Test error:', error);
  }
};

testSMSNotifications();