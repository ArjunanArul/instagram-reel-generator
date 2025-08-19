# 🚀 Setup Guide: OpenAI-Powered Instagram Reel Title Generator

## ✨ What You're Getting

Your Instagram Reel Title Generator now has **AI superpowers**! It uses OpenAI's GPT-4 to generate:
- 🎯 **Trendy, viral titles** that are currently trending
- 🔥 **Instagram-optimized hooks** that drive engagement
- 📱 **Algorithm-friendly content** that maximizes reach
- 🚀 **Real-time trending phrases** from social media
- #️⃣ **Trending hashtags** to boost your content

## 🛠️ Setup Steps

### 1. Install Dependencies
Open PowerShell in your project folder and run:
```powershell
cd "C:\Users\Arjun Arul\Desktop\instagram-reel-generator"
npm install
```

### 2. Get Your OpenAI API Key
1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign up/login to your account
3. Click "Create new secret key"
4. Copy the API key (starts with `sk-...`)

### 3. Create Environment File
1. Rename `env.example` to `.env`
2. Add your OpenAI API key:
```env
OPENAI_API_KEY=sk-your_actual_api_key_here
PORT=3000
```

### 4. Start the Backend Server
```powershell
npm start
```

### 5. Open Your App
- **Backend**: http://localhost:3000
- **Frontend**: The same URL (served by the backend)

## 🎯 How It Works Now

### **Before (Local Generation)**
- Basic template-based titles
- Limited variety
- Static content

### **After (AI-Powered)**
- **GPT-4 generated titles** based on current trends
- **Viral hooks** that are actually working right now
- **Instagram algorithm optimization** built-in
- **Trending hashtags** for maximum reach
- **Fallback system** if API is down

## 🔥 New Features

### **AI Title Generation**
- Analyzes your video description
- Generates 5 unique title variations
- Uses current viral language and trends
- Optimized for Instagram engagement

### **Trending Hashtags**
- AI-generated hashtags for your content
- Current trending tags for maximum reach
- One-click copy to clipboard
- Updated regularly via OpenAI

### **Smart Fallbacks**
- If OpenAI is down, uses local templates
- If API fails, gracefully degrades
- Always ensures you get titles

## 💰 OpenAI API Costs

### **Pricing (as of 2024)**
- **GPT-4**: ~$0.03 per 1K tokens
- **GPT-3.5**: ~$0.002 per 1K tokens
- **Typical cost per title generation**: $0.01-0.05

### **Cost Optimization**
- Uses GPT-4 for titles (better quality)
- Uses GPT-3.5 for hashtags (cheaper)
- Efficient token usage
- Fallback to local generation

## 🚀 Usage Examples

### **Input**: "Mountain biking through rocky terrain with amazing sunset views"

### **AI-Generated Titles**:
1. **Controversial**: "This Trail Will SHOCK You 😱"
2. **Hooky**: "Stop Scrolling, Watch This ⏰"
3. **Catchy**: "Sunset Magic on Wheels ✨"
4. **Viral**: "Going Viral RN 🚀"
5. **Trendy**: "2024's Hottest Trail 🔥"

### **AI-Generated Hashtags**:
`#trail #mountainbiking #sunset #adventure #outdoors #explore #nature #viral #trending #instagram`

## 🔧 Customization Options

### **Modify AI Prompts**
Edit `server.js` to change how titles are generated:
```javascript
const prompt = `Generate 5 trendy, viral Instagram reel titles...`;
```

### **Adjust AI Parameters**
Modify OpenAI settings in `server.js`:
```javascript
temperature: 0.8,        // Creativity (0.0-1.0)
max_tokens: 300,         // Response length
frequency_penalty: 0.1,  // Reduce repetition
```

### **Add New Title Types**
Extend the fallback system in `server.js`:
```javascript
const fallbackTemplates = {
    // Add new categories here
    motivational: [...],
    funny: [...],
    // etc.
};
```

## 🚨 Troubleshooting

### **"OpenAI API Error"**
- Check your API key in `.env`
- Verify you have OpenAI credits
- Check internet connection

### **"Port Already in Use"**
- Change PORT in `.env` file
- Or kill the process using the port

### **"Module Not Found"**
- Run `npm install` again
- Check Node.js version (needs 16+)

### **"CORS Error"**
- Backend is running on different port
- Check `server.js` CORS settings

## 🔒 Security Notes

- **Never commit** your `.env` file
- **Keep your API key** private
- **Monitor usage** in OpenAI dashboard
- **Set spending limits** in OpenAI account

## 📱 Production Deployment

### **For Personal Use**
- Keep running locally
- Use your own OpenAI API key

### **For Business/Sharing**
- Deploy to Vercel/Netlify (frontend)
- Deploy backend to Railway/Render
- Set environment variables in hosting platform

## 🎉 You're All Set!

Your Instagram Reel Title Generator now has:
- ✅ **AI-powered title generation**
- ✅ **Trending hashtag suggestions**
- ✅ **Viral hook optimization**
- ✅ **Instagram algorithm focus**
- ✅ **Professional backend API**
- ✅ **Smart fallback system**

**Start creating viral Instagram reels with AI-powered titles! 🚀✨**

---

## 📞 Need Help?

- Check the console for error messages
- Verify your OpenAI API key
- Ensure all dependencies are installed
- Check that the backend server is running

**Happy Creating! 🎬🔥**
