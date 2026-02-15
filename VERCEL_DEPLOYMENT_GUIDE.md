# 🚀 Vercel Deployment Guide - Comprehensive

**CTF Writeup Builder** - Professional Deployment Guide for Vercel

---

## 📋 Table of Contents

1. [Quick Start](#quick-start)
2. [Prerequisites](#prerequisites)
3. [Deployment Methods](#deployment-methods)
4. [Configuration](#configuration)
5. [Troubleshooting](#troubleshooting)
6. [Post-Deployment](#post-deployment)
7. [Advanced Topics](#advanced-topics)

---

## 🎯 Quick Start

**TL;DR - 3 Steps to Deploy:**

1. **Login to Vercel**: https://vercel.com (use GitHub OAuth)
2. **Import Repository**: Dashboard → "Add New..." → "Project" → Select `krockodog/trygitme.tech`
3. **Deploy**: Click "Deploy" button → Wait 2-5 minutes → Done! ✅

Your app will be live at: `https://trygitme-tech.vercel.app`

---

## ✅ Prerequisites

Before deploying, ensure you have:

- ✅ **GitHub Account** - The repository is hosted on GitHub
- ✅ **Vercel Account** - Free tier is sufficient (https://vercel.com/signup)
- ⚠️ **Optional**: AI API Keys (for Gemini/OpenAI features - users can provide their own)

### System Requirements

- **Node.js**: 18.x or higher (Vercel uses 20.x by default)
- **npm**: 8.x or higher
- **Next.js**: 15.5.9 (configured in package.json)

---

## 🚀 Deployment Methods

### Method 1: Vercel Dashboard (Recommended)

**Step-by-Step Instructions:**

1. **Login to Vercel**
   ```
   Navigate to: https://vercel.com
   Click: "Continue with GitHub"
   Authorize: Vercel GitHub App
   ```

2. **Import Repository**
   ```
   Dashboard → Click "Add New..." button
   Select → "Project"
   Import Git Repository → "krockodog/trygitme.tech"
   ```

3. **Configure Project (Auto-Detected)**
   ```
   Framework Preset: Next.js (auto-detected)
   Build Command: npm run build (auto-detected)
   Output Directory: .next (auto-detected)
   Install Command: npm install (auto-detected)
   ```

4. **Deploy**
   ```
   Click "Deploy" button
   Wait 2-5 minutes for build to complete
   ✅ Deployment successful!
   ```

**Benefits:**
- ✅ Zero configuration required
- ✅ Automatic framework detection
- ✅ Preview deployments for PRs
- ✅ Automatic SSL certificates
- ✅ Global CDN distribution

---

### Method 2: Vercel CLI

**For developers who prefer command-line tools:**

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```
   - Enter your email or use GitHub OAuth

3. **Deploy from Project Root**
   ```bash
   cd /path/to/trygitme.tech
   vercel
   ```

4. **Follow Interactive Prompts**
   ```
   ? Set up and deploy "~/trygitme.tech"? [Y/n] Y
   ? Which scope? → Your Vercel account
   ? Link to existing project? [y/N] N
   ? What's your project's name? trygitme-tech
   ? In which directory is your code located? ./
   ```

5. **Production Deployment**
   ```bash
   vercel --prod
   ```

**CLI Commands Reference:**
```bash
vercel            # Deploy to preview
vercel --prod     # Deploy to production
vercel ls         # List deployments
vercel inspect    # Inspect deployment
vercel logs       # View logs
vercel domains    # Manage domains
```

---

### Method 3: GitHub Integration (Automatic)

**Set up automatic deployments from Git pushes:**

1. **Import Project via Vercel Dashboard** (see Method 1)

2. **Configure Git Integration**
   ```
   Settings → Git
   ✅ Enable: "Automatic deployments from Git"
   ✅ Enable: "Preview deployments"
   ```

3. **Deployment Triggers**
   - **Production**: Push to `main` branch → Automatic production deployment
   - **Preview**: Push to any branch or PR → Automatic preview deployment
   - **Comments**: Vercel bot comments on PRs with preview URLs

**Branch Configuration:**
```
Production Branch: main (or master)
Preview Branches: All other branches
```

---

## ⚙️ Configuration

### Environment Variables (Optional)

The application works without environment variables (users provide API keys via UI), but you can set defaults:

**Via Dashboard:**
```
Project Settings → Environment Variables → Add

Name: NEXT_PUBLIC_GOOGLE_AI_API_KEY
Value: your_gemini_api_key_here
Environment: Production, Preview, Development

Name: NEXT_PUBLIC_OPENAI_API_KEY
Value: your_openai_api_key_here
Environment: Production, Preview, Development
```

**Via CLI:**
```bash
vercel env add NEXT_PUBLIC_GOOGLE_AI_API_KEY
vercel env add NEXT_PUBLIC_OPENAI_API_KEY
```

**Environment Variable Scopes:**
- **Production**: Used in production deployments
- **Preview**: Used in preview deployments (PRs, branches)
- **Development**: Used with `vercel dev`

---

### Build Settings

**Automatic Configuration** (No changes needed):
```json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "installCommand": "npm install",
  "outputDirectory": ".next"
}
```

**Custom Build Settings** (if needed):
```
Settings → General → Build & Development Settings

Build Command: npm run build
Output Directory: .next
Install Command: npm install
Development Command: npm run dev
```

---

### vercel.json Configuration

The project includes a minimal `vercel.json`:

```json
{
  "functions": {
    "api/**/*.ts": {
      "maxDuration": 60
    }
  }
}
```

**What's removed** (auto-detected by Vercel):
- ❌ `buildCommand` - Auto-detected from package.json
- ❌ `devCommand` - Auto-detected from package.json
- ❌ `installCommand` - Auto-detected
- ❌ `framework` - Auto-detected as Next.js
- ❌ `nodeVersion` - Defaults to 20.x
- ❌ `env` - Managed via Dashboard
- ❌ `headers` - Configured in next.config.mjs

**Benefits of minimal config:**
- ✅ Vercel auto-updates to latest best practices
- ✅ Less maintenance overhead
- ✅ Automatic framework optimizations

---

## 🔧 Troubleshooting

### Common Issues & Solutions

#### 1. Build Fails - Module Not Found

**Error:**
```
Error: Cannot find module 'next/core-web-vitals'
```

**Solution:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json .next
npm install
npm run build
```

**In Vercel Dashboard:**
```
Deployments → Failed Deployment → "Redeploy"
Check "Clear cache and retry"
```

---

#### 2. TypeScript Errors During Build

**Error:**
```
Type error: Property 'xyz' does not exist on type
```

**Solution:**
```bash
# Update TypeScript and check types
npm install typescript@latest
npm run build
```

**Vercel Configuration:**
```
Settings → General → Ignore Build Step
✅ Enabled for strict type checking bypass (not recommended)
```

---

#### 3. ESLint Errors Blocking Build

**Error:**
```
ESLint: Failed to load config "next" to extend from
```

**Solution:**
The project now uses ESLint 8.x for compatibility:
```json
{
  "devDependencies": {
    "eslint": "^8.57.1",
    "eslint-config-next": "^15.5.9",
    "@eslint/eslintrc": "^3.3.3"
  }
}
```

Configuration in `.eslintrc.json`:
```json
{
  "extends": "next/core-web-vitals"
}
```

---

#### 4. API Routes Timeout

**Error:**
```
Function execution timed out
```

**Solution:**
Already configured in `vercel.json`:
```json
{
  "functions": {
    "api/**/*.ts": {
      "maxDuration": 60
    }
  }
}
```

**For Pro/Enterprise plans:**
- Pro: up to 300 seconds
- Enterprise: up to 900 seconds

---

#### 5. Out of Memory During Build

**Error:**
```
JavaScript heap out of memory
```

**Solution:**
```
Settings → General → Build & Development Settings
Environment Variables → Add:
  NODE_OPTIONS=--max_old_space_size=4096
```

---

#### 6. Preview Deployment Not Created

**Check:**
1. ✅ Git integration enabled
2. ✅ Branch is not production branch
3. ✅ Vercel GitHub App has repository access

**Solution:**
```
Settings → Git → GitHub
Reconnect → Authorize repository access
```

---

## 🎉 Post-Deployment

### Verify Deployment

1. **Check Deployment Status**
   ```
   Dashboard → Your Project → Deployments
   Status: "Ready" = ✅ Success
   ```

2. **Test Application**
   ```
   Visit: https://trygitme-tech.vercel.app
   Test features:
   ✅ Page loads correctly
   ✅ Theme switching works
   ✅ PDF export functions
   ✅ Markdown editor responsive
   ✅ Language toggle (DE/EN)
   ```

3. **Check Build Logs**
   ```
   Deployments → Latest Deployment → "Building"
   Review logs for warnings or errors
   ```

---

### Custom Domain Setup

**Add Custom Domain:**

1. **Navigate to Domains**
   ```
   Project Settings → Domains
   ```

2. **Add Domain**
   ```
   Enter domain: example.com
   Add → Follow DNS configuration instructions
   ```

3. **DNS Configuration**
   ```
   Type: A Record
   Name: @
   Value: 76.76.21.21 (Vercel IP)

   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

4. **Verify Domain**
   ```
   Wait for DNS propagation (5-30 minutes)
   Vercel automatically provisions SSL certificate
   ```

---

### Performance Monitoring

**Analytics** (Free tier):
```
Project → Analytics
- Page views
- Unique visitors
- Top pages
- Performance metrics
```

**Speed Insights** (Pro tier):
```
Project → Speed Insights
- Real User Monitoring (RUM)
- Core Web Vitals
- Performance score
```

**Logs** (All tiers):
```
Project → Logs
- Function logs
- Edge logs
- Build logs
```

---

## 🚀 Advanced Topics

### Serverless Functions

The application includes API routes that run as serverless functions:

**Function Configuration:**
```json
{
  "functions": {
    "api/**/*.ts": {
      "maxDuration": 60,
      "memory": 1024
    }
  }
}
```

**Available Options:**
- `maxDuration`: Timeout in seconds (10-900)
- `memory`: RAM in MB (128-3008)
- `regions`: Deploy to specific regions

---

### Edge Functions

**Convert API route to Edge:**

```typescript
// pages/api/edge-example.ts
export const config = {
  runtime: 'edge',
}

export default async function handler(req: Request) {
  return new Response('Hello from Edge!')
}
```

**Benefits:**
- ⚡ Lower latency (runs in 100+ regions)
- 💰 Lower cost
- 🔒 Enhanced security

---

### Preview Deployments

**Features:**
- 🔍 Every PR gets unique preview URL
- 💬 Vercel bot comments on PR with link
- 🔗 Shareable preview links
- 🔄 Auto-updates on new commits

**Configuration:**
```
Settings → Git → Preview Deployments
✅ Enable for all branches
or
✅ Enable for specific branches only
```

---

### Monorepo Support

**If this becomes a monorepo:**

```
Settings → General → Root Directory
Set to: apps/web (or your Next.js app location)
```

---

### Security Best Practices

**Headers** (configured in next.config.mjs):
```javascript
async headers() {
  return [{
    source: '/(.*)',
    headers: [
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
    ]
  }]
}
```

**Environment Variables:**
- ⚠️ Never commit API keys to Git
- ✅ Use Vercel Dashboard for secrets
- ✅ Prefix client-side vars with `NEXT_PUBLIC_`

**Content Security Policy:**
- Configured in next.config.mjs
- Different policies for dev/prod
- Allows Next.js chunks and React

---

## 📊 Project Status

| Component | Version | Status |
|-----------|---------|--------|
| Next.js | 15.5.9 | ✅ Latest stable |
| React | 18.2.0 | ✅ Stable |
| TypeScript | 5.3.0 | ✅ Configured |
| ESLint | 8.57.1 | ✅ Compatible |
| Node.js | 20.x | ✅ Vercel default |

---

## 🆘 Support & Resources

### Vercel Documentation
- **General**: https://vercel.com/docs
- **Next.js**: https://nextjs.org/docs
- **Deployment**: https://vercel.com/docs/deployments/overview

### Project Documentation
- **Quick Deploy**: [QUICK_DEPLOY.md](./QUICK_DEPLOY.md)
- **User Guide**: [USER_GUIDE.md](./USER_GUIDE.md)
- **README**: [README.md](./README.md)
- **Contributing**: [CONTRIBUTING.md](./CONTRIBUTING.md)

### Getting Help
- 🐛 **Issues**: Report on GitHub Issues
- 💬 **Discussions**: GitHub Discussions
- 📧 **Vercel Support**: support@vercel.com (for Vercel-specific issues)

---

## ✅ Success Checklist

Before considering deployment complete:

- [ ] ✅ Build succeeds locally (`npm run build`)
- [ ] ✅ Linting passes (`npm run lint`)
- [ ] ✅ TypeScript compiles without errors
- [ ] ✅ Vercel deployment shows "Ready" status
- [ ] ✅ Application loads at deployment URL
- [ ] ✅ All features work (themes, PDF export, markdown editor)
- [ ] ✅ Language toggle works (DE/EN)
- [ ] ✅ AI features functional (with user API keys)
- [ ] ✅ LocalStorage persistence works
- [ ] ✅ No console errors in browser

---

**Last Updated**: 2025-01-22  
**Next.js Version**: 15.5.9  
**Deployment Platform**: Vercel  
**Estimated Deployment Time**: 2-5 minutes

---

**Happy Deploying! 🚀**
