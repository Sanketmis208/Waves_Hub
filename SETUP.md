# Setup Instructions

## YouTube API Key Configuration

The app requires a YouTube Data API v3 key to fetch videos. Follow these steps:

### 1. Get a YouTube API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Create a new project or select an existing one
3. Enable the **YouTube Data API v3**:
   - Go to "APIs & Services" > "Library"
   - Search for "YouTube Data API v3"
   - Click "Enable"
4. Create credentials:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "API Key"
   - Copy your API key

### 2. Configure the API Key

1. Open the `.env.local` file in the project root
2. Replace `your_youtube_api_key_here` with your actual API key:
   ```
   YOUTUBE_API_KEY=AIzaSy...your_actual_key_here
   ```
3. Add your OpenRouter API key to enable AI-powered summaries:
   ```
   OPENROUTER_API_KEY=sk-or-v1-...
   ```
   
   Get your OpenRouter API key from: https://openrouter.ai/
   The app uses the free DeepSeek R1 0528 Qwen3 8B model via OpenRouter.

### 3. Restart the Development Server

After adding the API key, restart your Next.js development server:

```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

### 4. Verify It's Working

- Open the app in your browser
- You should see videos loading on the home page
- If you see an error message, check:
  - The API key is correct in `.env.local`
  - The YouTube Data API v3 is enabled in your Google Cloud project
  - You've restarted the server after adding the key

## Troubleshooting

**No videos showing?**
- Check the browser console for errors
- Check the terminal/console where the server is running for API errors
- Verify your API key has the correct permissions
- Make sure the YouTube Data API v3 is enabled in Google Cloud Console

**API Quota Exceeded?**
- YouTube API has daily quotas (default: 10,000 units/day)
- Each search request uses ~100 units
- Consider implementing caching (already done in the code) or request a quota increase


