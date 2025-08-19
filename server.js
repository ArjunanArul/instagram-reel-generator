const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Initialize OpenAI
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

/**
 * Generate trendy Instagram reel titles using OpenAI
 * Creates viral, engaging hooks based on video description
 */
app.post('/api/generate-titles', async (req, res) => {
    try {
        const { brief, videoType = 'trail' } = req.body;
        
        if (!brief || !brief.trim()) {
            return res.status(400).json({ 
                error: 'Video description is required' 
            });
        }

        // Create a comprehensive prompt for trendy titles
        const prompt = `Generate 5 trendy, viral Instagram reel titles for a ${videoType} video. 
        
Video Description: "${brief}"

Requirements:
- Make titles 3-5 words maximum
- Use trending social media language and hooks
- Include emojis where appropriate
- Create titles that drive engagement and curiosity
- Use current viral phrases and trends
- Make them controversial, hooky, and catchy
- Focus on Instagram algorithm optimization

Generate exactly 5 titles in this format:
1. [Title with emoji] - Controversial
2. [Title with emoji] - Hooky  
3. [Title with emoji] - Catchy
4. [Title with emoji] - Viral
5. [Title with emoji] - Trendy

Make each title unique and optimized for maximum Instagram engagement.`;

        const completion = await openai.chat.completions.create({
            model: "gpt-4",
            messages: [
                {
                    role: "system",
                    content: "You are an expert Instagram content strategist who creates viral, engaging titles that maximize engagement and reach. You understand current social media trends and Instagram algorithm optimization."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            max_tokens: 300,
            temperature: 0.8,
            top_p: 1,
            frequency_penalty: 0.1,
            presence_penalty: 0.1
        });

        const generatedText = completion.choices[0].message.content;
        
        // Parse the generated titles
        const titles = parseGeneratedTitles(generatedText);
        
        res.json({
            success: true,
            titles: titles,
            rawResponse: generatedText
        });

    } catch (error) {
        console.error('OpenAI API Error:', error);
        res.status(500).json({
            error: 'Failed to generate titles',
            details: error.message
        });
    }
});

/**
 * Parse the OpenAI response into structured title objects
 */
function parseGeneratedTitles(generatedText) {
    const lines = generatedText.split('\n').filter(line => line.trim());
    const titles = [];
    
    lines.forEach((line, index) => {
        if (line.match(/^\d+\./)) {
            const parts = line.split(' - ');
            if (parts.length >= 2) {
                const titleText = parts[0].replace(/^\d+\.\s*/, '').trim();
                const titleType = parts[1].trim().toLowerCase();
                
                titles.push({
                    id: index + 1,
                    text: titleText,
                    type: titleType,
                    generated: true
                });
            }
        }
    });
    
    // If parsing fails, return fallback titles
    if (titles.length === 0) {
        return generateFallbackTitles();
    }
    
    return titles;
}

/**
 * Generate fallback titles if OpenAI fails
 */
function generateFallbackTitles() {
    const fallbackTemplates = {
        controversial: [
            "This Will SHOCK You 😱",
            "The TRUTH About... 🔥",
            "Why This Is WRONG ⚠️",
            "This Changes EVERYTHING 💥",
            "The Dark Side Of... 😈"
        ],
        hooky: [
            "Stop What You're Doing ⏰",
            "You Need To See This 👀",
            "This Is Life Changing ✨",
            "Watch Before It's Gone ⚡",
            "The Secret Nobody Knows 🤫"
        ],
        catchy: [
            "The Perfect Solution 💡",
            "Transform Your Life 🌟",
            "The Magic Moment ✨",
            "This Is Everything 🎯",
            "The Best Kept Secret 🤐"
        ],
        viral: [
            "Going Viral RN 🚀",
            "Trending Everywhere 🔥",
            "Everyone's Talking About This 📢",
            "The New Hot Topic 💯",
            "Breaking The Internet 💥"
        ],
        trendy: [
            "2024's Biggest Trend 📈",
            "What's Hot Right Now 🔥",
            "The Latest Craze ⚡",
            "Trending This Week 📅",
            "Viral Sensation 🌊"
        ]
    };
    
    const types = Object.keys(fallbackTemplates);
    const titles = [];
    
    types.forEach((type, index) => {
        const templates = fallbackTemplates[type];
        const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
        
        titles.push({
            id: index + 1,
            text: randomTemplate,
            type: type,
            generated: false
        });
    });
    
    return titles;
}

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'Instagram Reel Title Generator API is running',
        timestamp: new Date().toISOString()
    });
});

/**
 * Get trending hashtags for Instagram
 */
app.get('/api/trending-hashtags', async (req, res) => {
    try {
        const prompt = `Generate 10 trending Instagram hashtags for trail/adventure content that are currently popular and will increase reach. 
        
Format: Just the hashtags separated by spaces, no explanations.
Example: #trail #adventure #outdoors #explore #nature`;

        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: "You are a social media expert who knows current trending hashtags for Instagram."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            max_tokens: 100,
            temperature: 0.7
        });

        const hashtags = completion.choices[0].message.content.trim();
        
        res.json({
            success: true,
            hashtags: hashtags
        });

    } catch (error) {
        console.error('Hashtag generation error:', error);
        res.status(500).json({
            error: 'Failed to generate hashtags',
            details: error.message
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Instagram Reel Title Generator API running on port ${PORT}`);
    console.log(`📱 Frontend available at: http://localhost:${PORT}`);
    console.log(`🔑 Make sure to set your OPENAI_API_KEY in .env file`);
});

module.exports = app;
