# Deployment Guide for Saskreet Artist Website

This guide will help you deploy your website to your Namecheap domain.

## Prerequisites
- Domain registered with Namecheap
- Node.js installed on your machine
- Git (optional, but recommended)

## Step 1: Build Your Website

First, build your production-ready website:

```bash
npm run build
```

This creates a `dist` folder with all the optimized files ready for deployment.

## Step 2: Choose Your Hosting Option

### Option A: Vercel (Recommended - Free & Easy)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```
   Follow the prompts. Vercel will automatically detect your Vite project.

3. **Connect Your Domain:**
   - Go to your Vercel dashboard
   - Select your project
   - Go to Settings → Domains
   - Add your domain (e.g., `saskreet.com`)
   - Follow Vercel's DNS instructions

4. **Update Namecheap DNS:**
   - Log into Namecheap
   - Go to Domain List → Manage → Advanced DNS
   - Add these records:
     - Type: `A Record`, Host: `@`, Value: `76.76.21.21`, TTL: Automatic
     - Type: `CNAME Record`, Host: `www`, Value: `cname.vercel-dns.com`, TTL: Automatic

### Option B: Netlify (Free & Easy)

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Deploy:**
   ```bash
   netlify deploy --prod --dir=dist
   ```

3. **Connect Your Domain:**
   - Go to Netlify dashboard
   - Site settings → Domain management
   - Add custom domain
   - Follow Netlify's DNS instructions

4. **Update Namecheap DNS:**
   - Add A record: `@` → Netlify's IP (check Netlify dashboard)
   - Add CNAME: `www` → your-site.netlify.app

### Option C: GitHub Pages (Free)

1. **Create a GitHub repository** and push your code

2. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Add to package.json scripts:**
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

5. **Configure GitHub Pages:**
   - Go to repository Settings → Pages
   - Set source to `gh-pages` branch
   - Add custom domain

6. **Update Namecheap DNS:**
   - Add A records for GitHub Pages IPs (check GitHub docs)
   - Add CNAME: `www` → `yourusername.github.io`

### Option D: Namecheap Hosting (cPanel)

1. **Build your site:**
   ```bash
   npm run build
   ```

2. **Upload files:**
   - Log into Namecheap cPanel
   - Go to File Manager
   - Navigate to `public_html` folder
   - Upload ALL contents of the `dist` folder (not the folder itself)
   - Make sure `index.html` is in the root of `public_html`

3. **Configure domain:**
   - Your domain should already point to Namecheap hosting
   - If not, update DNS to point to Namecheap's nameservers

### Option E: VPS/Server (Advanced)

If you have a VPS or server:

1. **Build locally:**
   ```bash
   npm run build
   ```

2. **Upload dist folder** to your server (via FTP, SCP, etc.)

3. **Configure web server** (Nginx/Apache) to serve the `dist` folder

4. **Point domain DNS** to your server's IP address

## Step 3: DNS Configuration in Namecheap

Regardless of hosting choice, you'll need to update DNS:

1. Log into Namecheap
2. Go to **Domain List** → Click **Manage** on your domain
3. Go to **Advanced DNS** tab
4. Add/modify records based on your hosting provider's requirements

Common records:
- **A Record**: Points domain to IP address
- **CNAME Record**: Points subdomain (www) to another domain
- **Nameservers**: Points entire domain to hosting provider

## Step 4: SSL Certificate

Most modern hosting providers (Vercel, Netlify) automatically provide free SSL certificates. For other hosts, you may need to:
- Use Let's Encrypt (free)
- Purchase SSL certificate
- Use hosting provider's SSL tool

## Step 5: Test Your Deployment

1. Wait for DNS propagation (can take up to 48 hours, usually much faster)
2. Visit your domain in a browser
3. Test all links and functionality
4. Check mobile responsiveness

## Troubleshooting

- **404 errors**: Make sure your hosting is configured for SPA (Single Page Application) routing
- **DNS not working**: Wait 24-48 hours for propagation, or check DNS records
- **Build errors**: Run `npm run build` locally first to check for issues
- **Assets not loading**: Check that base path in vite.config.ts is correct

## Recommended: Vercel or Netlify

For easiest deployment with automatic SSL and CDN, I recommend **Vercel** or **Netlify**. Both are free for personal projects and handle everything automatically.

