require('dotenv').config();

async function testAI() {
  console.log('🧪 Testing OpenAI API Configuration...\n');
  
  // Check if API key exists
  if (!process.env.OPENAI_API_KEY) {
    console.error('❌ OPENAI_API_KEY not found in .env file');
    return;
  }
  
  console.log('✅ API Key found');
  console.log(`   Key: ${process.env.OPENAI_API_KEY.substring(0, 20)}...`);
  
  try {
    const fetch = (await import('node-fetch')).default;
    
    console.log('\n📡 Testing API connection...');
    
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          { role: 'system', content: 'You are MELA AI, a helpful assistant.' },
          { role: 'user', content: 'Say "Hello! I am MELA AI and I am working perfectly!"' }
        ],
        max_tokens: 50
      })
    });
    
    if (!response.ok) {
      const error = await response.json();
      console.error('❌ API Error:', error);
      return;
    }
    
    const data = await response.json();
    const aiResponse = data.choices[0]?.message?.content;
    
    console.log('✅ API Connection Successful!\n');
    console.log('🤖 MELA AI Response:');
    console.log(`   "${aiResponse}"\n`);
    console.log('✨ Your AI is ready to use!');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testAI();
