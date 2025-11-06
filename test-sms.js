/**
 * SMS Test Script
 * Tests AfroMessage SMS service with your phone number
 */

const axios = require('axios');

// Your AfroMessage credentials
const SMS_CONFIG = {
  api: 'https://api.afromessage.com/api/send',
  token: 'eyJhbGciOiJIUzI1NiJ9.eyJpZGVudGlmaWVyIjoia1FPcnBLeWFwT0Zneml4QTVZb3dLTGpaeHd0dzA0TnAiLCJleHAiOjE4ODM1OTE3ODUsImlhdCI6MTcyNTgyNTM4NSwianRpIjoiNzhjZGY3MTctNzI5Yi00NDIxLTgzZTEtN2VjZmQ2YzZlNzE3In0.RmGf1Ort_kvvNyKDDWkTZNYzkewPU9wuOtQI0XLqeBM',
  identifierId: 'e80ad9d8-adf3-463f-80f4-7c4b39f7f164',
  senderName: 'DARULKUBRA'
};

// Test phone number
const TEST_PHONE = '0906181788';

// Format phone number - try without country code
function formatPhoneNumber(phone) {
  return phone.trim().replace(/[\s\-()]/g, '');
}

// Send test SMS
async function testSMS() {
  console.log('\n🧪 SMS Service Test\n');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  
  const formattedPhone = formatPhoneNumber(TEST_PHONE);
  console.log(`📱 Original Phone: ${TEST_PHONE}`);
  console.log(`📱 Formatted Phone: ${formattedPhone}`);
  console.log(`📤 Sender: ${SMS_CONFIG.senderName}`);
  
  const testMessage = `🧪 SMS Test - Sharing Notification\n\nHello! This is a test message from your Notion App.\n\n📝 Note Shared!\nJohn Doe shared a note "Q4 Planning" with you.\n\nCheck your Notion App to view it.\n\n- Notion App`;
  
  console.log(`\n📨 Message:\n${testMessage}\n`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  
  try {
    const payload = {
      from: SMS_CONFIG.identifierId,
      sender: SMS_CONFIG.senderName,
      to: formattedPhone,
      message: testMessage,
      callback: ''
    };
    
    console.log('\n⏳ Sending SMS...\n');
    
    const response = await axios.post(SMS_CONFIG.api, payload, {
      headers: {
        'Authorization': `Bearer ${SMS_CONFIG.token}`,
        'Content-Type': 'application/json'
      }
    });
    
    console.log('✅ Response received from AfroMessage:\n');
    console.log(JSON.stringify(response.data, null, 2));
    
    if (response.data.acknowledge === 'success') {
      console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log('🎉 SUCCESS! SMS sent successfully!');
      console.log('📱 Check your phone: 0906181788');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    } else {
      console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log('❌ SMS Failed!');
      console.log('Error:', response.data.response?.errors?.[0] || 'Unknown error');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    }
    
  } catch (error) {
    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('❌ ERROR!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    
    if (error.response) {
      console.log('Status:', error.response.status);
      console.log('Response:', JSON.stringify(error.response.data, null, 2));
    } else {
      console.log('Error:', error.message);
    }
    console.log('\n');
  }
}

// Run the test
console.log('🚀 Starting SMS Test...');
testSMS();

