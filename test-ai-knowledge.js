require('dotenv').config();

async function testAIKnowledge() {
  console.log('🧪 Testing MELA AI Knowledge of App Structure...\n');
  
  if (!process.env.OPENAI_API_KEY) {
    console.error('❌ OPENAI_API_KEY not found');
    return;
  }
  
  try {
    const fetch = (await import('node-fetch')).default;
    
    const testQuestions = [
      "What pages are available in this app?",
      "Is there a notifications page?",
      "What can I do in the Reports page?"
    ];
    
    for (const question of testQuestions) {
      console.log(`\n📝 Question: "${question}"\n`);
      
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
              content: `You are MELA AI, an AI assistant for this productivity app.

AVAILABLE PAGES:
- Home: Dashboard with team statistics and quick actions
- Projects: Project management with CRUD operations
- Documents: File management (PDF, Excel, Word, Images, Videos, Links)
- Notes/Notepad: Personal note-taking with markdown support
- Saved Notes: Saved note collection
- Meeting Notes: Meeting database view
- Meeting Templates: Reusable meeting templates
- Reports: Analytics dashboard with charts and metrics
- Submit Report: Report submission form
- Shared Reports: View shared reports
- Tasks: Task management (within projects)
- Trash: Deleted items management
- Profile: User profile and preferences
- AI Assistant: This AI chat interface
- User Management: Team member management (managers only)
- Admin Dashboard: Company settings and analytics (admins only)

IMPORTANT: There is NO separate Notifications page - notifications are handled in-app only.

Provide accurate answers based only on the actual app structure.`
            },
            { role: 'user', content: question }
          ],
          max_tokens: 200
        })
      });
      
      if (!response.ok) {
        console.error('❌ API Error');
        continue;
      }
      
      const data = await response.json();
      const answer = data.choices[0]?.message?.content;
      
      console.log(`🤖 MELA AI: ${answer}\n`);
      console.log('─'.repeat(80));
    }
    
    console.log('\n✅ AI Knowledge Test Complete!');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testAIKnowledge();
