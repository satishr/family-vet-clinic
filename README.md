# Paws & Care Family Veterinary Clinic Website

A modern, responsive landing page for a family veterinary clinic built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Responsive Design**: Mobile-first approach with beautiful UI across all devices
- **Appointment Form**: Integrated booking form with email notifications via Resend
- **Services Showcase**: Comprehensive list of veterinary services with pricing
- **Testimonials**: Client reviews with profile images
- **Interactive Map**: Google Maps integration showing clinic location
- **Smooth Scrolling**: Seamless navigation between sections
- **Sticky Elements**: Top navigation bar and bottom call-to-action bar
- **SEO Optimized**: Proper meta tags and semantic HTML structure

## 📋 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Form Handling**: Resend API
- **Icons**: React Icons
- **Deployment**: Vercel

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd "new vet-clinic"
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```env
RESEND_API_KEY=your_resend_api_key_here
CLINIC_EMAIL=your_clinic_email@example.com
```

To get a Resend API key:
- Sign up at [resend.com](https://resend.com)
- Verify your domain or use the test domain (onboarding@resend.dev)
- Copy your API key from the dashboard

4. **Run the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## 🌐 Deployment to Vercel

### Step 1: Prepare GitHub Repository

1. Initialize git (if not already done):
```bash
git init
git add .
git commit -m "Initial commit: Vet clinic website"
```

2. Create a new repository on GitHub:
   - Go to [github.com/new](https://github.com/new)
   - Name your repository (e.g., "family-vet-clinic")
   - Don't initialize with README (you already have one)
   - Click "Create repository"

3. Push your code to GitHub:
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

1. **Sign up/Login to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up or login with your GitHub account

2. **Import Project**
   - Click "Add New Project"
   - Select your GitHub repository
   - Vercel will automatically detect Next.js

3. **Configure Environment Variables**
   - In the "Configure Project" section, expand "Environment Variables"
   - Add your variables:
     - `RESEND_API_KEY`: Your Resend API key
     - `CLINIC_EMAIL`: Email address to receive appointment requests
   
4. **Deploy**
   - Click "Deploy"
   - Wait for the build to complete (usually 1-2 minutes)
   - Your site will be live at `https://your-project-name.vercel.app`

### Step 3: Custom Domain (Optional)

1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add your custom domain
4. Follow Vercel's instructions to update your DNS records

### Continuous Deployment

Once connected to GitHub, Vercel will automatically:
- Deploy when you push to the `main` branch
- Create preview deployments for pull requests
- Roll back to previous deployments if needed

## 📁 Project Structure

```
new vet-clinic/
├── docs/
│   └── PRD.md              # Product Requirements Document
├── public/
│   ├── vet-images/         # Veterinary clinic photos
│   └── reviews/            # Client testimonial photos
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── appointment/
│   │   │       └── route.ts  # Form submission API
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Home page
│   └── components/
│       ├── AppointmentForm.tsx
│       ├── Footer.tsx
│       ├── Header.tsx
│       ├── Hero.tsx
│       ├── Location.tsx
│       ├── Services.tsx
│       ├── StickyBottomBar.tsx
│       ├── Testimonials.tsx
│       └── TopBar.tsx
├── .env.example            # Example environment variables
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## 🎨 Customization

### Update Clinic Information

1. **Contact Details**: Update in the following files:
   - `src/components/TopBar.tsx`
   - `src/components/StickyBottomBar.tsx`
   - `src/components/Location.tsx`
   - `src/components/Footer.tsx`

2. **Services & Pricing**: Edit `src/components/Services.tsx`

3. **Testimonials**: Update `src/components/Testimonials.tsx`

4. **Clinic Name/Logo**: Modify `src/components/Header.tsx` and `src/components/Footer.tsx`

5. **Images**: Replace images in `public/vet-images/` and `public/reviews/`

### Color Scheme

The primary color palette is defined in `tailwind.config.ts`. To change the blue theme:

```typescript
colors: {
  primary: {
    // Update these values
    500: '#3b82f6',  // Main blue
    600: '#2563eb',  // Darker blue
    700: '#1d4ed8',  // Even darker
    // ... etc
  },
}
```

## 🔧 Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## 📧 Email Configuration

The appointment form uses Resend to send emails. To customize:

1. Update the email template in `src/app/api/appointment/route.ts`
2. For production, verify your domain with Resend
3. Update the `from` address to use your verified domain

## 🌟 Features Breakdown

### Sections

1. **Top Bar**: Social media links, phone, and address
2. **Header**: Logo and navigation with smooth scroll
3. **Hero**: Eye-catching headline with appointment form
4. **Services**: 8 service cards with icons and pricing
5. **Testimonials**: 5 client reviews with photos
6. **Location**: Google Maps embed with contact information
7. **Footer**: Links, services, and contact details
8. **Sticky Bottom Bar**: Always-visible call-to-action

### Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🐛 Troubleshooting

### Images Not Loading
- Ensure images are in the `public` folder
- Image paths should start with `/` (e.g., `/vet-images/photo.jpg`)
- Check Next.js Image optimization configuration

### Form Not Sending
- Verify `RESEND_API_KEY` is set in `.env.local`
- Check Resend dashboard for error logs
- Ensure email addresses are valid

### Build Errors
- Run `npm install` to ensure all dependencies are installed
- Clear `.next` folder: `rm -rf .next` (or manually delete)
- Check for TypeScript errors: `npm run build`

## 📄 License

This project is proprietary software for Paws & Care Family Veterinary Clinic.

## 🤝 Support

For questions or issues, contact the development team or refer to the PRD document in `docs/PRD.md`.

## 🚀 Future Enhancements

See `docs/PRD.md` for planned features including:
- Online scheduling system
- Client portal
- Blog section
- Multi-language support
- Live chat integration

