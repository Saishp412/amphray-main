# Amphray Laboratories Website

A modern, responsive pharmaceutical website built with Next.js and Express.js, featuring advanced animations and glassmorphism design inspired by the EduSage project.

## Tech Stack

### Frontend
- **Framework**: Next.js v16+ with React v19 (App Router)
- **Styling**: Tailwind CSS v4 with OKLCH color system
- **Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **Animations**: Custom CSS keyframes and React hooks
- **API Client**: Axios

### Backend
- **Runtime**: Node.js with Express.js v5
- **Database**: MongoDB with Mongoose v8
- **Security**: Helmet, CORS
- **Logging**: Morgan

## Features

- **Modern Design**: Glassmorphism effects with backdrop blur
- **Advanced Animations**: Staggered reveals, hover effects, mouse-following gradients
- **Responsive Layout**: Mobile-first design with smooth transitions
- **Interactive Elements**: Scroll-triggered animations, parallax effects
- **Contact Forms**: Functional contact and newsletter subscriptions
- **Product Showcase**: Dynamic product listings with categories
- **Certifications Display**: Quality badges and certifications

## Project Structure

```
amphray/
├── frontend/                 # Next.js frontend application
│   ├── app/                 # App Router pages
│   │   ├── globals.css      # Global styles with custom animations
│   │   ├── layout.tsx       # Root layout component
│   │   └── page.tsx         # Home page
│   ├── components/          # Reusable components
│   │   └── ui/              # shadcn/ui components
│   ├── lib/                 # Utility functions
│   └── ...                  # Next.js configuration files
└── backend/                 # Express.js backend API
    ├── server.js            # Main server file
    ├── .env.example         # Environment variables template
    └── package.json         # Backend dependencies
```

## Getting Started

### Prerequisites
- Node.js 18+ installed
- MongoDB running locally or connection string

### Installation

1. **Clone and setup frontend**:
```bash
cd frontend
npm install
```

2. **Clone and setup backend**:
```bash
cd backend
npm install
cp .env.example .env  # Configure your environment variables
```

### Running the Applications

1. **Start the backend server**:
```bash
cd backend
npm run dev
```
The backend will run on `http://localhost:5000`

2. **Start the frontend development server**:
```bash
cd frontend
npm run dev
```
The frontend will run on `http://localhost:3000`

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/featured` - Get featured products
- `GET /api/products/category/:category` - Get products by category
- `POST /api/products` - Create new product (admin)

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contacts` - Get all contacts (admin)

### Newsletter
- `POST /api/newsletter` - Subscribe to newsletter
- `GET /api/newsletter/subscribers` - Get subscribers (admin)

### Health
- `GET /api/health` - Health check endpoint

## Design System

### Color System
The project uses OKLCH color space for vibrant, perceptual colors:
- Primary: `oklch(0.205 0 0)` (deep black)
- Gradients: Black to blue transitions
- Glassmorphism: Backdrop blur with transparency

### Typography
- **Display**: Space Grotesk with tight letter spacing
- **Body**: Inter for readability
- **Weights**: 300-700 for hierarchy

### Animations
- `slide-up`: Staggered content reveals
- `scale-in`: Smooth scaling effects
- `float`: Gentle floating animation
- `gradient-shift`: Dynamic gradient movement

### Interactive Elements
- **Mouse tracking**: Gradient orb follows cursor
- **Scroll effects**: Navbar morphing on scroll
- **Hover states**: Group hover effects with transforms
- **Micro-interactions**: Button animations and transitions

## Environment Variables

Backend `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/amphray
PORT=5000
NODE_ENV=development
```

## Development Notes

- The frontend uses TypeScript for type safety
- Tailwind CSS v4 with custom OKLCH variables
- Glassmorphism effects throughout the design
- Responsive design with mobile-first approach
- SEO optimized with proper meta tags
- Accessibility considerations with semantic HTML

## License

MIT License - Amphray Laboratories © 2024
