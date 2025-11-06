const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Helper function to call OpenAI API
const callOpenAI = async (messages, temperature = 0.7, maxTokens = 1000) => {
  const fetch = (await import('node-fetch')).default;
  
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages,
      temperature,
      max_tokens: maxTokens,
      top_p: 0.9,
      frequency_penalty: 0.1,
      presence_penalty: 0.1
    })
  });

  if (!response.ok) {
    const error = await response.json();
    console.error('OpenAI API Error:', error);
    throw new Error('AI service error');
  }

  const data = await response.json();
  let aiResponse = data.choices[0]?.message?.content || 'Sorry, I couldn\'t generate a response.';
  
  // Decode HTML entities
  return aiResponse
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
};

// 1. Full App AI - Analyzes entire app context
router.post('/app-chat', auth, async (req, res) => {
  try {
    const { query, appData = {} } = req.body;

    if (!query) {
      return res.status(400).json({ error: 'Query is required' });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: 'AI service not configured' });
    }

    const messages = [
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
      {
        role: 'user',
        content: `App Context: ${JSON.stringify(appData)}\n\nQuestion: ${query}`
      }
    ];

    const aiResponse = await callOpenAI(messages, 0.7, 1500);
    res.json({ response: aiResponse });
  } catch (error) {
    console.error('App AI Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 2. Page AI - Analyzes current page only
router.post('/page-chat', auth, async (req, res) => {
  try {
    const { query, pageContext = '', pageName = '' } = req.body;

    if (!query) {
      return res.status(400).json({ error: 'Query is required' });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: 'AI service not configured' });
    }

    const messages = [
      {
        role: 'system',
        content: `You are MELA AI, a helpful assistant currently viewing the ${pageName} page.

You can:
1. Answer general questions about anything
2. Provide page-specific insights when relevant
3. Help with tasks related to this page

Current page context: ${pageName}

Be helpful and conversational. Answer all questions, whether they're about this page or general topics.`
      },
      {
        role: 'user',
        content: `Current Page: ${pageName}\nPage Content: ${pageContext}\n\nQuestion: ${query}`
      }
    ];

    const aiResponse = await callOpenAI(messages, 0.7, 1000);
    res.json({ response: aiResponse });
  } catch (error) {
    console.error('Page AI Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 3. Inline AI - Analyzes text area content
router.post('/inline-chat', auth, async (req, res) => {
  try {
    const { query, textContent = '', fieldName = '' } = req.body;

    if (!query) {
      return res.status(400).json({ error: 'Query is required' });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: 'AI service not configured' });
    }

    const messages = [
      {
        role: 'system',
        content: `You are MELA AI, helping with text and content.

You can:
- Answer any questions
- Summarize and enhance text
- Calculate numbers
- Format as markdown (tables, lists, headings)
- Improve writing
- Create structured content

Be helpful and provide direct, actionable responses. For formatting requests, return clean markdown.`
      },
      {
        role: 'user',
        content: `Field: ${fieldName}\nText Content: ${textContent}\n\nTask: ${query}`
      }
    ];

    const aiResponse = await callOpenAI(messages, 0.5, 800);
    res.json({ response: aiResponse });
  } catch (error) {
    console.error('Inline AI Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Legacy endpoint for backward compatibility
router.post('/chat', auth, async (req, res) => {
  try {
    const { query, context = '', temperature = 0.7, maxTokens = 500 } = req.body;

    if (!query) {
      return res.status(400).json({ error: 'Query is required' });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: 'AI service not configured' });
    }

    const messages = [
      {
        role: 'system',
        content: `You are MELA AI, a helpful and intelligent assistant.

You can answer ANY questions - general knowledge, calculations, advice, app-specific tasks, etc.

App context (when relevant): Projects, Documents, Notes, Meeting Notes, Reports, Tasks, User Management, Profile, Admin Dashboard. No separate Notifications page.

Be conversational and helpful. Always introduce yourself as MELA AI when greeting. Provide clear, actionable answers to all questions.`
      },
      {
        role: 'user',
        content: context ? `Context: ${context}\n\nQuestion: ${query}` : query
      }
    ];

    const aiResponse = await callOpenAI(messages, temperature, maxTokens);
    res.json({ response: aiResponse });
  } catch (error) {
    console.error('AI Chat Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;