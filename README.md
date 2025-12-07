# 🏠 LuxeInteriors - Premium Interior Design Website

A modern, fully-featured interior design portfolio and business website built with React, Vite, Tailwind CSS, and Framer Motion.

## ✨ Features

- **🎨 Modern UI/UX**: Beautiful gradient designs with smooth animations
- **📱 Fully Responsive**: Works seamlessly on all devices
- **🖼️ Portfolio Showcase**: Dynamic project gallery with category filtering
- **🎬 Video Integration**: YouTube video testimonials and project showcases
- **↔️ Before/After Slider**: Interactive image comparison slider
- **💰 Cost Calculator**: Real-time project cost estimation tool
- **⭐ Testimonials Carousel**: Client reviews with ratings and video testimonials
- **🔐 Admin Dashboard**: Content management system (CMS) for easy updates
- **📊 Analytics Dashboard**: Track projects, services, and testimonials
- **🎯 Smooth Scrolling**: Enhanced user navigation experience
- **🌟 Framer Motion Animations**: Engaging micro-interactions

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or download this project**

```bash
cd interior-design-website
```

2. **Install dependencies**

```bash
npm install
```

3. **Start development server**

```bash
npm run dev
```

The website will open at `http://localhost:3000`

## 📦 Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist` folder.

## 🌐 Deploy to Vercel

### Method 1: Using Vercel CLI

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

### Method 2: Using GitHub + Vercel Dashboard

1. **Push to GitHub**

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite configuration
   - Click "Deploy"

## 🔧 Configuration

### Build Settings for Vercel

```
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

### Environment Variables (Optional)

Create a `.env` file for any API keys or configuration:

```env
VITE_API_URL=your_api_url_here
VITE_YOUTUBE_API_KEY=your_youtube_key_here
```

## 📁 Project Structure

```
interior-design-website/
├── public/              # Static assets
├── src/
│   ├── App.jsx         # Main application component
│   ├── main.jsx        # Application entry point
│   └── index.css       # Global styles with Tailwind
├── index.html          # HTML template
├── package.json        # Dependencies and scripts
├── tailwind.config.js  # Tailwind CSS configuration
├── vite.config.js      # Vite configuration
└── README.md           # This file
```

## 🎨 Customization

### Change Colors

Edit `tailwind.config.js` to customize the color scheme:

```js
colors: {
  primary: {
    500: '#your-color-here',
    600: '#your-color-here',
  },
}
```

### Update Content

All content is stored in the `App.jsx` file:
- `INITIAL_PROJECTS` - Portfolio projects
- `INITIAL_SERVICES` - Service offerings
- `INITIAL_TESTIMONIALS` - Client testimonials
- `CALCULATOR_DATA` - Cost calculator materials and rates

### Admin Dashboard

- **Default Password**: `admin123`
- Change password in `App.jsx` by modifying the `handleAdminLogin` function

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Beautiful icon library

## 📝 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎯 Features Breakdown

### 1. Portfolio Section
- Category-based filtering
- Hover effects and animations
- Video integration support
- Responsive grid layout

### 2. Services Section
- Icon-based service cards
- Detailed descriptions
- Hover animations

### 3. Before/After Slider
- Interactive drag-to-compare
- Touch and mouse support
- Multiple transformation showcases

### 4. Cost Calculator
- Material selection
- Real-time calculation
- Labor + Materials + Tax
- Instant estimates

### 5. Admin Dashboard
- Project management (Add/Edit/Delete)
- Service management
- Testimonial management
- Quick statistics
- Content analytics

## 🔐 Security Notes

- Change the admin password in production
- Consider adding JWT authentication for real admin panel
- Use environment variables for sensitive data
- Implement rate limiting for forms

## 🌟 Performance Optimization

- Lazy loading images
- Code splitting with React.lazy (can be added)
- Optimized bundle size with Vite
- Responsive images with srcset (can be added)
- CDN integration via Vercel

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 📞 Support

For issues or questions:
- Open an issue on GitHub
- Email: support@luxeinteriors.com

## 🚀 Future Enhancements

- [ ] Backend integration (Node.js/Express/Prisma)
- [ ] Database (PostgreSQL)
- [ ] Email notifications
- [ ] Blog section
- [ ] E-commerce integration
- [ ] Virtual room tours (3D)
- [ ] AI-powered design suggestions
- [ ] Multi-language support
- [ ] Dark mode
- [ ] PWA support

## 🎉 Demo Credentials

**Admin Login:**
- Password: `admin123`

## 💡 Tips

1. Replace all Unsplash images with your actual project images
2. Update social media links in the footer
3. Add your Google Analytics ID
4. Configure SEO meta tags in `index.html`
5. Add your contact form backend (FormSpree, EmailJS, or custom)

---

Made with ❤️ for Interior Designers

**Happy Designing! 🎨**