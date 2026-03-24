# Deployment Guide

Complete guide for deploying the Paws & Care Veterinary Clinic website to Vercel.

## Prerequisites

Before deploying, ensure you have:

1. ✅ A GitHub account
2. ✅ A Vercel account (sign up at [vercel.com](https://vercel.com))
3. ✅ A Resend account with API key (sign up at [resend.com](https://resend.com))
4. ✅ All code committed to a Git repository

## Quick Start Deployment

### Option 1: Deploy via Vercel Dashboard (Recommended)

This is the easiest method for first-time deployment.

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Click "Import Project"
   - Select your GitHub repository
   - Click "Import"

3. **Configure**
   - Vercel auto-detects Next.js settings
   - Add environment variables:
     - `RESEND_API_KEY`: `re_xxxxxxxxxxxxx`
     - `CLINIC_EMAIL`: `info@yourvetclinic.com`

4. **Deploy**
   - Click "Deploy"
   - Wait 1-2 minutes
   - Visit your live site!

### Option 2: Deploy via Vercel CLI

For developers who prefer command-line tools.

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Add Environment Variables**
   ```bash
   vercel env add RESEND_API_KEY
   vercel env add CLINIC_EMAIL
   ```

5. **Deploy to Production**
   ```bash
   vercel --prod
   ```

## Environment Variables Setup

### Required Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `RESEND_API_KEY` | Your Resend API key | `re_xxxxxxxxxxxxx` |
| `CLINIC_EMAIL` | Email to receive appointments | `appointments@pawsandcare.com` |

### Getting Your Resend API Key

1. Sign up at [resend.com](https://resend.com)
2. Go to Dashboard → API Keys
3. Click "Create API Key"
4. Name it (e.g., "Vet Clinic Production")
5. Copy the key (starts with `re_`)
6. Store it securely (you won't see it again!)

### Setting Variables in Vercel

**Via Dashboard:**
1. Go to your project in Vercel
2. Settings → Environment Variables
3. Add each variable
4. Select environment: Production, Preview, Development
5. Click "Save"

**Via CLI:**
```bash
vercel env add RESEND_API_KEY production
vercel env add CLINIC_EMAIL production
```

## Custom Domain Configuration

### Step 1: Purchase Domain
- Purchase from: Namecheap, GoDaddy, Google Domains, etc.
- Recommended: `pawsandcare.com` or similar

### Step 2: Add Domain to Vercel
1. Project Settings → Domains
2. Enter your domain name
3. Click "Add"

### Step 3: Configure DNS

Vercel will show you which DNS records to add. Usually:

**For root domain (example.com):**
- Type: A
- Name: @
- Value: 76.76.21.21

**For www subdomain:**
- Type: CNAME
- Name: www
- Value: cname.vercel-dns.com

### Step 4: Verify
- DNS propagation takes 24-48 hours (usually much faster)
- Check status in Vercel dashboard
- Certificate (HTTPS) is automatic

## Continuous Deployment

Once connected to GitHub, deployments are automatic:

### Main Branch → Production
```bash
git add .
git commit -m "Update services pricing"
git push origin main
```
→ Automatically deploys to production

### Feature Branches → Preview
```bash
git checkout -b new-feature
# Make changes
git push origin new-feature
# Create PR on GitHub
```
→ Automatically creates preview deployment

### Preview URLs
- Each PR gets unique URL: `https://vet-clinic-git-new-feature-username.vercel.app`
- Test before merging
- Share with stakeholders

## Rollback Deployments

If something goes wrong:

1. Go to Vercel Dashboard → Deployments
2. Find previous working deployment
3. Click "..." → "Promote to Production"
4. Instant rollback!

## Monitoring & Analytics

### Vercel Analytics (Free)
Enable in project settings:
- Real-time analytics
- Performance metrics
- User insights

### Setup:
1. Project Settings → Analytics
2. Enable Vercel Analytics
3. Add to your site (auto-enabled for Next.js)

## Performance Optimization

### Image Optimization
Already configured via Next.js Image component:
- Automatic WebP conversion
- Responsive images
- Lazy loading

### Edge Caching
Vercel automatically caches static assets at edge locations worldwide.

### Build Optimization
```bash
# Before deploying, test production build
npm run build
npm start
```

## Troubleshooting

### Build Failures

**Error: "Module not found"**
```bash
# Solution: Install missing dependencies
npm install
git add package.json package-lock.json
git commit -m "Update dependencies"
git push
```

**Error: "Type errors"**
```bash
# Solution: Fix TypeScript errors locally
npm run build
# Fix any errors shown
git add .
git commit -m "Fix TypeScript errors"
git push
```

### Environment Variable Issues

**Symptom:** Form submissions fail in production

**Solution:**
1. Verify variables are set in Vercel
2. Restart deployment: Deployments → ... → Redeploy
3. Check spelling and formatting

### Domain Not Working

**Symptom:** Domain shows "Not Found" or doesn't connect

**Solutions:**
- Wait for DNS propagation (24-48 hours)
- Verify DNS records match Vercel's requirements
- Check domain registrar settings
- Try clearing DNS cache: `ipconfig /flushdns` (Windows) or `sudo dscacheutil -flushcache` (Mac)

### Email Not Sending

**Symptom:** Form submits but no email received

**Check:**
1. Resend API key is correct
2. Email address is verified in Resend
3. Check Resend dashboard for logs
4. Verify `CLINIC_EMAIL` is set correctly

## Security Best Practices

### 1. Environment Variables
- Never commit `.env.local` to Git
- Use different keys for staging/production
- Rotate keys periodically

### 2. API Routes
- Already secured (server-side only)
- No API keys exposed to client

### 3. Form Validation
- Server-side validation implemented
- CORS handled automatically by Next.js

### 4. HTTPS
- Automatic with Vercel
- Free SSL certificates
- Auto-renewal

## Maintenance

### Regular Updates

**Monthly:**
```bash
# Update dependencies
npm update
npm audit fix

# Test locally
npm run build
npm start

# Deploy
git add .
git commit -m "Update dependencies"
git push
```

**As Needed:**
- Review Vercel logs for errors
- Monitor email deliverability
- Check analytics for usage patterns
- Update content and pricing

### Backup Strategy

- GitHub serves as code backup
- Vercel keeps deployment history (90 days on free plan)
- Export analytics data regularly

## Support Resources

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Next.js Docs:** [nextjs.org/docs](https://nextjs.org/docs)
- **Resend Docs:** [resend.com/docs](https://resend.com/docs)
- **Vercel Support:** support@vercel.com

## Deployment Checklist

Before going live:

- [ ] All environment variables set
- [ ] Custom domain configured
- [ ] Email sending tested
- [ ] Mobile responsiveness verified
- [ ] All links work
- [ ] Images load correctly
- [ ] Contact information is correct
- [ ] SEO meta tags updated
- [ ] Analytics enabled
- [ ] Error tracking configured
- [ ] Performance tested (Lighthouse score > 90)

## Post-Deployment

1. **Test Everything**
   - Submit test appointment
   - Verify email receipt
   - Test on mobile device
   - Check all navigation links

2. **Monitor**
   - Check Vercel dashboard daily (first week)
   - Review error logs
   - Monitor email delivery

3. **Announce**
   - Update Google My Business
   - Share on social media
   - Email existing clients
   - Update printed materials

---

## Quick Reference Commands

```bash
# Deploy to production
vercel --prod

# Check deployment status
vercel ls

# View logs
vercel logs

# View environment variables
vercel env ls

# Remove a deployment
vercel rm [deployment-url]

# Inspect project
vercel inspect [deployment-url]
```

---

**Need Help?** Refer to the main README.md or check the PRD document in `docs/PRD.md`.

