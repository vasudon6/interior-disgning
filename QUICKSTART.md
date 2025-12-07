# ⚡ QUICKSTART - 5 मिनट में शुरू करें!

## 🚀 Super Fast Setup

### Step 1: Install Dependencies (1 मिनट)
```bash
cd interior-design-website
npm install
```

### Step 2: Start Development Server (30 सेकंड)
```bash
npm run dev
```

**Website खुल जाएगी:** `http://localhost:3000` 🎉

---

## 📝 Basic Customization (5 मिनट)

### 1. Company Name बदलें
`src/App.jsx` में खोजें और बदलें:
- "LuxeInteriors" → आपकी Company का नाम

### 2. Admin Password बदलें
`src/App.jsx` में खोजें:
```javascript
if (adminPassword === 'admin123')
```
बदलें: `'admin123'` → `'yourpassword'`

### 3. Contact Info Update करें
`src/App.jsx` में Footer section में:
- Email address
- Phone number
- Address

---

## 🎨 Content Update करें

### Projects Add करें
`src/App.jsx` में:
```javascript
const INITIAL_PROJECTS = [
  { 
    id: 1, 
    title: 'आपका Project',
    category: 'Home',
    image: 'https://your-image-url.com/image.jpg'
  },
  // More projects...
]
```

### Services Add करें
```javascript
const INITIAL_SERVICES = [
  { 
    id: 1, 
    title: 'आपकी Service',
    desc: 'Description यहां लिखें',
    icon: '✨'
  },
]
```

---

## 🌐 Deploy to Vercel (5 मिनट)

### Method 1: GitHub + Vercel Dashboard

**Step 1:** GitHub पर Push करें
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

**Step 2:** Vercel पर Deploy करें
1. Visit: https://vercel.com
2. Login with GitHub
3. Click "New Project"
4. Select your repository
5. Click "Deploy"
6. Done! ✅

**Live URL:** `your-project.vercel.app`

---

## 🔧 Quick Commands

```bash
# Development server शुरू करें
npm run dev

# Production build बनाएं
npm run build

# Build preview देखें
npm run preview

# Git status check करें
git status

# Changes commit करें
git add .
git commit -m "Your message"
git push
```

---

## 🎯 Essential File Locations

| What | Where |
|------|-------|
| Main App Code | `src/App.jsx` |
| Global Styles | `src/index.css` |
| Colors Config | `tailwind.config.js` |
| HTML Template | `index.html` |
| Images (local) | `public/images/` |

---

## 🐛 Quick Fixes

### Port already in use?
```bash
# Press Ctrl+C to stop server
# Then restart with different port
```

Edit `vite.config.js`:
```javascript
server: {
  port: 3001  // Change this
}
```

### Build error?
```bash
rm -rf node_modules package-lock.json
npm install
```

### Git error?
```bash
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

---

## 📱 Test Checklist

Before deploying, check:
- [ ] Website loads properly
- [ ] All images visible
- [ ] Admin login works (password: admin123)
- [ ] Calculator works
- [ ] Mobile responsive
- [ ] No console errors

---

## 🎨 Color Schemes (Quick Change)

Want different colors? Update `src/index.css`:

```css
/* Purple & Pink (Current) */
bg-gradient-to-r from-purple-600 to-pink-600

/* Blue & Teal */
bg-gradient-to-r from-blue-600 to-teal-600

/* Orange & Red */
bg-gradient-to-r from-orange-600 to-red-600

/* Green & Emerald */
bg-gradient-to-r from-green-600 to-emerald-600
```

---

## 💡 Pro Tips

1. **Auto-save in VS Code**: File → Auto Save
2. **Hot Reload**: Changes reflect automatically in browser
3. **Console Errors**: Press F12 to see browser console
4. **Git Commit Often**: Commit after every major change
5. **Test Mobile**: Press F12 → Device Toolbar

---

## 📚 Need More Help?

| Guide | When to Use |
|-------|-------------|
| `SETUP_GUIDE.md` | Detailed Hindi instructions |
| `DEPLOYMENT.md` | Complete Vercel deployment guide |
| `README.md` | Full documentation |

---

## ⚡ Speed Run (2 मिनट)

```bash
# Install
npm install

# Run
npm run dev

# Open browser → http://localhost:3000
# Edit src/App.jsx
# Changes auto-update!
```

---

## 🎉 You're Ready!

**Next Steps:**
1. Customize content in `src/App.jsx`
2. Add your images
3. Test locally
4. Push to GitHub
5. Deploy on Vercel

**That's it! आपकी website ready है! 🚀**

---

**Need help?** Check other .md files for detailed guides!

**Happy Coding! 💻**