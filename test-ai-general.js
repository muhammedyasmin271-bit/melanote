require('dotenv').config();

async function testGeneralQuestions() {
  console.log('🧪 Testing MELA AI - General Questions...\n');
  
  const fetch = (await import('node-fetch')).default;
  
  const questions = [
    "How do I pay monthly rent?",
    "What is 25 * 48?",
    "What pages are in this app?"
  ];
  
  for (const question of questions) {
    console.log(`📝 Q: "${question}"\n`);
    
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          {
            role: 'system',
            content: `You are MELA AI, a helpful and intelligent AI assistant integrated into this productivity app.

You can:
1. Answer general questions about anything (calculations, information, advice, etc.)
2. Help with app-specific tasks when relevant
3. Analyze data and provide insights
4. Assist with content creation and formatting

APP CONTEXT (use when relevant):
- Available pages: Home, Projects, Documents, Notes, Meeting Notes, Reports, Tasks, Profile, User Management, Admin Dashboard
- Features: Project management, file uploads, note-taking, analytics, team collaboration
- No separate Notifications page (in-app only)

Be conversational, helpful, and answer ALL questions - not just app-specific ones. If a question isn't about the app, still provide a helpful response. Always introduce yourself as MELA AI when greeting users.`
          },
          { role: 'user', content: question }
        ],
        max_tokens: 150
      })
    });
    
    const data = await response.json();
    const answer = data.choices[0]?.message?.content;
    
    console.log(`🤖 A: ${answer}\n`);
    console.log('─'.repeat(80) + '\n');
  }
  
  console.log('✅ Test Complete!');
}

testGeneralQuestions();
