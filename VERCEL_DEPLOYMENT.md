# Vercel Deployment Guide

This CTF Writeup Builder application is now fully configured for deployment on Vercel.

## Prerequisites

- A Vercel account (sign up at https://vercel.com)
- A GitHub account with this repository

## Deployment Steps

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New..." → "Project"
3. Import this Git repository
4. Vercel will automatically detect it's a Next.js project
5. Click "Deploy"

That's it! Vercel will automatically:
- Detect the Next.js framework
- Install dependencies
- Build the application
- Deploy it to a production URL

### Option 2: Deploy via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy from the project directory:
   ```bash
   vercel
   ```

4. Follow the prompts to complete deployment

## Configuration

### Environment Variables (Optional)

The application works without environment variables as users can provide their own AI API keys through the UI. However, if you want to provide default API keys, you can set:

- `OPENAI_API_KEY` - Your OpenAI API key (optional)
- `GEMINI_API_KEY` - Your Google Gemini API key (optional)

To add environment variables in Vercel:
1. Go to your project settings in Vercel Dashboard
2. Navigate to "Environment Variables"
3. Add your variables

### Build Configuration

The repository includes a `vercel.json` file with optimized settings:
- Framework: Next.js
- Build Command: `npm run build`
- Install Command: `npm install`
- Region: Frankfurt (fra1) - can be changed based on your location

## Features

This CTF Writeup Builder includes:
- Multi-language support (German & English)
- Multiple themes (Matrix, Cyberpunk, Retro, Tron, Blade, Modern, Chrome, RGB Bloom)
- PDF export functionality
- Markdown editor
- AI-powered content generation (with user-provided API keys)
- Responsive design
- Dark mode support

## Post-Deployment

After deployment, your application will be available at a URL like:
`https://your-project-name.vercel.app`

You can:
- Set up a custom domain in Vercel settings
- Configure automatic deployments from Git pushes
- Monitor analytics and performance
- Set up preview deployments for pull requests

## Support

For issues related to:
- **Vercel deployment**: Check [Vercel Documentation](https://vercel.com/docs)
- **Application features**: Check the repository's README.md and USER_GUIDE.md

## Notes

- The AI features (PDF processing, content suggestions) require users to provide their own API keys through the UI
- The application stores writeups locally in the browser's localStorage
- PDF export works entirely client-side, no server processing required
