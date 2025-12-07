# 🚀 Setup Guide / सेटअप गाइड

## हिंदी में निर्देश (Hindi Instructions)

### 📋 आवश्यकताएं (Requirements)
- Node.js (संस्करण 16 या उच्चतर)
- Git (GitHub के लिए)
- एक कोड एडिटर (VS Code सुझाया गया)

### 🔧 स्थापना कदम (Installation Steps)

#### 1. प्रोजेक्ट फोल्डर में जाएं
```bash
cd interior-design-website
```

#### 2. Dependencies इंस्टॉल करें
```bash
npm install
```

यह सभी आवश्यक पैकेज इंस्टॉल करेगा (React, Vite, Tailwind CSS, आदि)

#### 3. Development Server शुरू करें
```bash
npm run dev
```

वेबसाइट `http://localhost:3000` पर खुलेगी

#### 4. Production Build बनाएं
```bash
npm run build
```

यह `dist` फोल्डर में optimized files बनाएगा

---

## 🌐 GitHub पर Upload करना

### कमांड लाइन से (Command Line)

```bash
# Git शुरू करें
git init

# सभी फाइलें add करें
git add .

# Commit करें
git commit -m "Interior Design Website - Initial Commit"

# GitHub पर repository बनाएं और फिर:
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### GitHub Desktop से (आसान तरीका)

1. GitHub Desktop खोलें
2. "Add an Existing Repository" चुनें
3. `interior-design-website` फोल्डर select करें
4. "Publish repository" पर क्लिक करें
5. Repository name दें और "Publish" क्लिक करें

---

## 🚀 Vercel पर Deploy करना

### विधि 1: Vercel Dashboard (सबसे आसान)

1. **Vercel पर Sign Up करें**
   - जाएं: https://vercel.com
   - GitHub से login करें

2. **New Project बनाएं**
   - Dashboard में "New Project" क्लिक करें
   - अपनी GitHub repository select करें

3. **Import करें**
   - Vercel automatically Vite detect कर लेगा
   - Build settings:
     - Build Command: `npm run build`
     - Output Directory: `dist`
     - Install Command: `npm install`

4. **Deploy करें**
   - "Deploy" बटन पर क्लिक करें
   - 2-3 मिनट में आपकी website live हो जाएगी!

### विधि 2: Vercel CLI (Advanced)

```bash
# Vercel CLI इंस्टॉल करें
npm install -g vercel

# Login करें
vercel login

# Deploy करें
vercel

# Production deploy के लिए
vercel --prod
```

---

## 🎨 Website Customize करना

### Content बदलना

`src/App.jsx` file खोलें और निम्नलिखित sections edit करें:

#### 1. Projects/Portfolio
```javascript
const INITIAL_PROJECTS = [
  { 
    id: 1, 
    title: 'अपना प्रोजेक्ट नाम',
    category: 'Home', 
    image: 'आपकी image का URL'
  },
  // और projects add करें...
]
```

#### 2. Services
```javascript
const INITIAL_SERVICES = [
  { 
    id: 1, 
    title: 'आपकी सेवा',
    desc: 'विवरण',
    icon: '✨'
  },
  // और services add करें...
]
```

#### 3. Testimonials (प्रशंसापत्र)
```javascript
const INITIAL_TESTIMONIALS = [
  { 
    id: 1, 
    name: 'ग्राहक का नाम',
    content: 'Review text',
    rating: 5
  },
  // और testimonials add करें...
]
```

### रंग बदलना (Colors)

`tailwind.config.js` file में:

```javascript
colors: {
  primary: {
    500: '#YOUR_COLOR', // अपना पसंदीदा रंग
    600: '#YOUR_COLOR',
  },
}
```

### Company Name और Logo

1. `src/App.jsx` में "LuxeInteriors" खोजें
2. अपनी company name से बदलें
3. Logo के लिए `public` folder में image add करें

---

## 🔐 Admin Panel

### Login करना
- Password: `admin123`
- Password बदलने के लिए `src/App.jsx` में `handleAdminLogin` function edit करें

### Features
- ✅ Projects add/delete करें
- ✅ Services manage करें
- ✅ Statistics देखें
- ✅ Content update करें

---

## 📸 Images Upload करना

### Option 1: Unsplash से (Free)
```
https://unsplash.com/photos/YOUR_IMAGE_ID?auto=format&fit=crop&q=80&w=1000
```

### Option 2: Cloudinary (Recommended)
1. Cloudinary account बनाएं (Free)
2. Images upload करें
3. URL copy करें और code में use करें

### Option 3: Local Images
```javascript
// images को public folder में रखें
image: '/images/your-image.jpg'
```

---

## ❓ Common Issues और Solutions

### Issue 1: npm install fail हो रहा है
**Solution:**
```bash
# Node modules delete करें
rm -rf node_modules package-lock.json

# फिर से install करें
npm install
```

### Issue 2: Port 3000 already in use
**Solution:**
```bash
# Port बदलें vite.config.js में
server: {
  port: 3001  // या कोई और port
}
```

### Issue 3: Vercel deploy fail
**Solution:**
- Check build locally: `npm run build`
- Verify all dependencies are in package.json
- Check Vercel build logs for specific errors

---

## 📱 Contact Form Setup (Optional)

### EmailJS के साथ

1. EmailJS account बनाएं: https://www.emailjs.com/
2. Template setup करें
3. Code में add करें:

```javascript
import emailjs from '@emailjs/browser';

const sendEmail = (e) => {
  e.preventDefault();
  emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', e.target, 'YOUR_PUBLIC_KEY')
    .then(() => alert('Message sent!'))
    .catch(() => alert('Failed to send'));
};
```

---

## 🎯 Next Steps

1. ✅ Code को customize करें
2. ✅ अपनी images add करें
3. ✅ Content update करें
4. ✅ GitHub पर push करें
5. ✅ Vercel पर deploy करें
6. ✅ Custom domain add करें (optional)

---

## 💡 Pro Tips

1. **Regular Backups**: अपने code को regularly commit करें
2. **Test Locally**: Deploy करने से पहले local test करें
3. **SEO Optimize**: Meta tags और descriptions add करें
4. **Analytics**: Google Analytics add करें traffic track करने के लिए
5. **Performance**: Images को optimize करें fast loading के लिए

---

## 🆘 Help की जरूरत है?

**Video Tutorial**: YouTube पर "Deploy Vite React to Vercel" search करें

**Documentation**:
- React: https://react.dev
- Vite: https://vitejs.dev
- Tailwind CSS: https://tailwindcss.com
- Vercel: https://vercel.com/docs

**Common Commands**:
```bash
npm run dev          # Development server
npm run build        # Production build
npm run preview      # Preview build locally
git status           # Check git status
git add .            # Stage all changes
git commit -m "msg"  # Commit changes
git push             # Push to GitHub
```

---

## ✅ Checklist Before Deploy

- [ ] सभी personal information update की
- [ ] Images replace किए अपने projects के साथ
- [ ] Admin password change किया
- [ ] Contact information update किया
- [ ] Social media links update किए
- [ ] Local test किया (`npm run build`)
- [ ] Git commit किया
- [ ] GitHub पर push किया
- [ ] Vercel से connect किया
- [ ] Deploy success हुआ
- [ ] Live site check की

---

## 🎉 Congratulations!

आपकी Interior Design website अब live है! 🚀

**अगले features add करने के लिए:**
- Blog section
- Image gallery with lightbox
- Booking/Appointment system
- Payment integration
- Customer dashboard
- Email automation

---

**Made with ❤️ | सफलता की शुभकामनाएं!**