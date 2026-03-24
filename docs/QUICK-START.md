# Quick Start Guide

Get your veterinary clinic website running in 5 minutes!

## ⚡ Fast Setup

### 1. Install Dependencies (1 minute)
```bash
cd "D:\Udemy\Cursor AI Web Design\new vet-clinic"
npm install
```

### 2. Set Up Environment Variables (2 minutes)

Create a `.env.local` file in the root directory:

```env
RESEND_API_KEY=re_your_api_key_here
CLINIC_EMAIL=info@pawsandcare.com
```

**Get your Resend API key:**
1. Go to [resend.com/signup](https://resend.com/signup)
2. Sign up (free account works!)
3. Go to API Keys → Create API Key
4. Copy and paste into `.env.local`

### 3. Run the Website (30 seconds)
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

## 🎨 Customize Your Site

### Update Contact Information

**1. Phone Number** (408-123-1234)
Update in these 4 files:
- `src/components/TopBar.tsx` (line 37)
- `src/components/StickyBottomBar.tsx` (line 16)
- `src/components/Location.tsx` (line 48)
- `src/components/Footer.tsx` (line 70)

**2. Address** (2199 Paseo Del Oro...)
Update in these 4 files:
- `src/components/TopBar.tsx` (line 48)
- `src/components/Location.tsx` (line 19 & 44)
- `src/components/Footer.tsx` (line 74)

**3. Social Media Links**
Update in these 2 files:
- `src/components/TopBar.tsx` (lines 21-41)
- `src/components/Footer.tsx` (lines 27-51)

### Change Services or Pricing

Edit `src/components/Services.tsx` starting at line 14.

Example:
```typescript
{
  icon: <FaStethoscope className="text-4xl text-primary-600" />,
  name: 'Wellness Exams',
  description: 'Your custom description here',
  price: 'From $75',  // Change price here
},
```

### Update Testimonials

Edit `src/components/Testimonials.tsx` starting at line 14.

### Change Clinic Name

Update in these 2 files:
- `src/components/Header.tsx` (line 39-41)
- `src/components/Footer.tsx` (line 22)

## 🚀 Deploy to Production (10 minutes)

### Quick Deploy Checklist

1. **Create GitHub Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Vet clinic website"
   ```

2. **Push to GitHub**
   - Create new repo at [github.com/new](https://github.com/new)
   - Follow the commands shown (similar to):
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

3. **Deploy on Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Add environment variables:
     - `RESEND_API_KEY`
     - `CLINIC_EMAIL`
   - Click Deploy

4. **Done!** Your site is live at: `https://your-project.vercel.app`

## 📱 Test Your Site

### Before Going Live - Check These:

- [ ] Visit homepage - looks good?
- [ ] Click all menu items - smooth scroll works?
- [ ] Submit appointment form - email received?
- [ ] Check on mobile phone - responsive?
- [ ] All contact info correct?
- [ ] Services and prices accurate?
- [ ] Social media links work?
- [ ] Map shows correct location?

## 🆘 Common Issues

### "Module not found" error
```bash
# Solution:
npm install
```

### Form doesn't send email
1. Check `.env.local` exists
2. Verify `RESEND_API_KEY` is correct
3. Make sure no spaces in the key

### Images not loading
- Images should be in `public/vet-images/` and `public/reviews/`
- Restart dev server: Stop (Ctrl+C) and `npm run dev` again

### Port 3000 already in use
```bash
# Run on different port:
npm run dev -- -p 3001
```

## 📞 Need More Help?

- **Full Setup**: Read `README.md`
- **Deployment Details**: Read `docs/DEPLOYMENT.md`
- **Project Requirements**: Read `docs/PRD.md`
- **Current Status**: Read `docs/status.md`

## 🎯 Next Steps

1. **Customize** content and contact info
2. **Test** everything locally
3. **Deploy** to Vercel
4. **Share** your new website!

---

**Pro Tip:** The dev server has hot reload. Edit files and save - changes appear instantly in your browser! 🔥

