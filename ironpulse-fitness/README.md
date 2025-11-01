# IronPulse Fitness - Gym Training Website

A modern, high-energy one-page website for a fitness training brand built with Next.js, TypeScript, and Tailwind CSS.

## 🎯 Features

- **Hero Section** - Eye-catching hero with background image and compelling CTA
- **About Section** - Introduction to the gym with key statistics
- **Training Programs** - 5 different training programs with beautiful card layouts
- **Trainer Profiles** - Meet the expert trainers with their specialties
- **Testimonials** - Real client success stories with ratings
- **Pricing Plans** - Three membership tiers (Basic, Pro, Elite)
- **Contact Form** - Booking form for free trial sessions
- **Footer** - Social links, quick navigation, and contact information

## 🎨 Design

- **Color Theme**: Black, Red, and White (energetic and strong)
- **Typography**: Bold, modern fonts
- **Animations**: Smooth hover effects and transitions
- **Responsive**: Fully responsive design for all devices
- **Images**: High-quality fitness images from Unsplash

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd ironpulse-fitness
```

2. Install dependencies (already done):
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
ironpulse-fitness/
├── app/
│   ├── components/
│   │   ├── Hero.tsx          # Hero section with CTA
│   │   ├── About.tsx         # About section with stats
│   │   ├── Programs.tsx      # Training programs grid
│   │   ├── Trainers.tsx      # Trainer profiles
│   │   ├── Testimonials.tsx  # Client testimonials
│   │   ├── Pricing.tsx       # Membership pricing plans
│   │   ├── Contact.tsx       # Contact form and info
│   │   └── Footer.tsx        # Footer with links
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Main page
├── public/                   # Static assets
├── next.config.ts            # Next.js configuration
├── tailwind.config.ts        # Tailwind CSS configuration
└── package.json              # Dependencies
```

## 🎯 Conversion Goals

The website is optimized to encourage users to:
- Book a free trial session
- Sign up for membership plans
- Contact trainers for personal coaching
- Learn about available programs

## 🛠️ Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React** - UI library
- **Unsplash** - High-quality fitness images

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎨 Customization

### Colors
Edit the color scheme in your components or extend Tailwind config:
- Primary: Red (#DC2626)
- Background: Black (#000000)
- Secondary: Zinc/Gray shades

### Content
Update content in each component file:
- Programs: `app/components/Programs.tsx`
- Trainers: `app/components/Trainers.tsx`
- Pricing: `app/components/Pricing.tsx`
- Testimonials: `app/components/Testimonials.tsx`

### Images
Replace Unsplash URLs with your own images in component files.

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Support

For questions or support, contact: info@ironpulsefitness.com

---

Built with ❤️ for fitness enthusiasts
