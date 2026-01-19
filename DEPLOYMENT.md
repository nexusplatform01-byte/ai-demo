# Deployment Guide

This guide covers deploying the AI Website Builder to various platforms.

## Table of Contents

1. [Vercel (Recommended)](#vercel-recommended)
2. [Netlify](#netlify)
3. [Docker](#docker)
4. [AWS](#aws)
5. [Environment Variables](#environment-variables)
6. [Post-Deployment](#post-deployment)

## Vercel (Recommended)

Vercel is the recommended platform for deploying Next.js applications.

### Prerequisites
- GitHub/GitLab/Bitbucket account
- Vercel account (free tier available)

### Steps

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

3. **Configure Environment Variables**
   - In Vercel dashboard, go to Project Settings → Environment Variables
   - Add: `OPENAI_API_KEY=your_api_key_here`
   - Make sure to add for all environments (Production, Preview, Development)

4. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete
   - Your app will be live at `https://your-project.vercel.app`

### Auto-Deploy

Vercel automatically deploys:
- **Production**: when you push to `main` branch
- **Preview**: when you create a pull request

## Netlify

### Prerequisites
- GitHub account
- Netlify account

### Steps

1. **Build Configuration**
   Create `netlify.toml`:
   ```toml
   [build]
     command = "npm run build"
     publish = ".next"

   [[plugins]]
     package = "@netlify/plugin-nextjs"
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site"
   - Connect your repository
   - Set build command: `npm run build`
   - Set publish directory: `.next`

3. **Environment Variables**
   - Go to Site Settings → Environment Variables
   - Add: `OPENAI_API_KEY=your_api_key_here`

4. **Deploy**
   - Netlify will automatically deploy
   - Your app will be live at `https://your-project.netlify.app`

## Docker

### Prerequisites
- Docker installed
- Docker Hub account (optional)

### Dockerfile

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED 1

RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

### Docker Compose

Create `docker-compose.yml`:
```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - OPENAI_API_KEY=${OPENAI_API_KEY}
    restart: unless-stopped
```

### Build and Run

```bash
# Build image
docker build -t ai-website-builder .

# Run container
docker run -p 3000:3000 -e OPENAI_API_KEY=your_key ai-website-builder

# Or use Docker Compose
docker-compose up -d
```

## AWS

### Using AWS Amplify

1. **Prerequisites**
   - AWS account
   - AWS CLI installed

2. **Deploy**
   - Go to AWS Amplify Console
   - Click "New app" → "Host web app"
   - Connect your repository
   - Set build settings:
     ```yaml
     version: 1
     frontend:
       phases:
         preBuild:
           commands:
             - npm ci
         build:
           commands:
             - npm run build
       artifacts:
         baseDirectory: .next
         files:
           - '**/*'
       cache:
         paths:
           - node_modules/**/*
     ```
   - Add environment variables
   - Deploy

### Using EC2

1. **Launch EC2 Instance**
   - Ubuntu 22.04 LTS
   - t2.medium or larger
   - Open ports 80, 443, 22

2. **Install Dependencies**
   ```bash
   # Connect to instance
   ssh -i your-key.pem ubuntu@your-instance-ip

   # Update system
   sudo apt update && sudo apt upgrade -y

   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs

   # Install PM2
   sudo npm install -g pm2

   # Install Nginx
   sudo apt install nginx -y
   ```

3. **Deploy Application**
   ```bash
   # Clone repository
   git clone your-repo.git
   cd ai-website-builder

   # Install dependencies
   npm install

   # Build
   npm run build

   # Start with PM2
   pm2 start npm --name "ai-builder" -- start
   pm2 save
   pm2 startup
   ```

4. **Configure Nginx**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

5. **Enable HTTPS with Let's Encrypt**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

## Environment Variables

### Required Variables

- `OPENAI_API_KEY` - Your OpenAI API key (required for AI features)

### Optional Variables

- `NODE_ENV` - Set to `production` for production builds
- `NEXT_PUBLIC_APP_URL` - Your application URL
- `PORT` - Port to run the application (default: 3000)

### Setting Environment Variables

**Vercel:**
```bash
vercel env add OPENAI_API_KEY
```

**Netlify:**
```bash
netlify env:set OPENAI_API_KEY your_key_here
```

**Docker:**
```bash
docker run -e OPENAI_API_KEY=your_key app
```

**Local:**
Create `.env.local`:
```env
OPENAI_API_KEY=your_key_here
```

## Post-Deployment

### 1. Verify Deployment

- Visit your deployed URL
- Test framework selection
- Test code editor
- Test AI generation (requires API key)
- Test file operations
- Test preview functionality

### 2. Configure Custom Domain

**Vercel:**
- Go to Project Settings → Domains
- Add your custom domain
- Update DNS records

**Netlify:**
- Go to Domain Settings
- Add custom domain
- Update DNS records

### 3. Enable Analytics (Optional)

Add to `.env.local`:
```env
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```

### 4. Set Up Monitoring

- **Vercel**: Built-in analytics and monitoring
- **Custom**: Use services like:
  - Sentry for error tracking
  - LogRocket for session replay
  - DataDog for APM

### 5. Configure CDN

For better performance:
- Enable Vercel Edge Network (automatic)
- Or use Cloudflare for caching

## Performance Optimization

### 1. Enable Compression

Add to `next.config.ts`:
```typescript
module.exports = {
  compress: true,
}
```

### 2. Image Optimization

Already configured with Next.js Image component

### 3. Code Splitting

Automatic with Next.js App Router

### 4. Caching

Configure cache headers:
```typescript
// next.config.ts
module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
}
```

## Troubleshooting

### Build Fails

1. Check Node.js version (18+)
2. Clear cache: `rm -rf .next node_modules && npm install`
3. Check environment variables
4. Review build logs

### Runtime Errors

1. Check server logs
2. Verify environment variables
3. Check API key validity
4. Monitor error tracking service

### Performance Issues

1. Enable production mode
2. Check bundle size
3. Optimize images
4. Enable caching
5. Use CDN

## Scaling

### Horizontal Scaling

**Vercel/Netlify**: Automatic scaling included

**AWS/Custom**:
- Use load balancer
- Deploy multiple instances
- Configure auto-scaling

### Database

If adding database:
- Use managed service (AWS RDS, MongoDB Atlas)
- Configure connection pooling
- Enable read replicas

### Caching

Add Redis for:
- Session storage
- API response caching
- Rate limiting

## Security

### Best Practices

1. **Environment Variables**
   - Never commit `.env.local`
   - Use secret management service
   - Rotate API keys regularly

2. **HTTPS**
   - Always use HTTPS in production
   - Enable HSTS headers

3. **Rate Limiting**
   - Implement on API routes
   - Use services like Upstash

4. **CSP Headers**
   - Configure Content Security Policy
   - Prevent XSS attacks

### Security Headers

Add to `next.config.ts`:
```typescript
async headers() {
  return [
    {
      source: '/(.*)',
      headers: [
        {
          key: 'X-Frame-Options',
          value: 'DENY',
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
        {
          key: 'X-XSS-Protection',
          value: '1; mode=block',
        },
      ],
    },
  ]
}
```

## Monitoring

### Metrics to Track

- Response times
- Error rates
- API usage
- User engagement
- Build times
- Bundle sizes

### Tools

- **Vercel Analytics**: Built-in for Vercel deployments
- **Google Analytics**: User tracking
- **Sentry**: Error tracking
- **LogRocket**: Session replay
- **Lighthouse**: Performance audits

## Backup

### Database Backups

If using database:
- Enable automatic backups
- Test restore procedures
- Store off-site

### Code Backups

- Use version control (Git)
- Multiple remotes
- Regular commits

## Support

For deployment issues:
- Check [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- Open GitHub issue
- Contact support team

---

Happy Deploying! 🚀
