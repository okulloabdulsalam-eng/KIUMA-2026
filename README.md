# KIUMA 2026 - Mobile-First Islamic Association Website

## 📱 Mobile-First Approach

KIUMA 2026 is a complete rebuild of the Islamic Association website using a **mobile-first approach**. The design is optimized primarily for mobile screens (360px–430px) while maintaining desktop compatibility.

## 🚀 Features

### 📱 Mobile-Optimized Design
- **Touch-Friendly Interface**: All interactive elements meet minimum 44px touch targets
- **Responsive Layout**: Fluid design that adapts to all screen sizes
- **Mobile Navigation**: Slide-out menu and bottom navigation bar
- **Gesture Support**: Swipe gestures for navigation
- **Safe Area Support**: Proper handling of modern phone notches and safe areas

### 🕌 Islamic Features
- **Static Prayer Times**: Accurate prayer time display with next prayer countdown
- **Prayer Reminders**: Browser notifications for prayer times
- **Islamic Character Series**: Educational content on Islamic values
- **Quran Integration**: Easy access to Quranic content
- **Community Features**: Events, programs, and activities

### 🛠️ Technical Features
- **Progressive Web App**: Installable on mobile devices
- **Offline Support**: Works offline with service worker
- **Performance Optimized**: Fast loading and smooth animations
- **Accessibility**: WCAG compliant with proper contrast and tap targets
- **Cross-Browser**: Works on all modern browsers

## 📋 Requirements

- **Node.js**: 14.0.0 or higher
- **Modern Browser**: Chrome 50+, Safari 9+, Firefox 45+, Android 4.4+
- **Mobile Device**: Optimized for 360px-430px screens

## 🛠️ Installation

1. **Clone or Download** the project
2. **Navigate** to the Kiuma2026 directory
3. **Install dependencies**:
   ```bash
   npm install
   ```

## 🚀 Running the Application

### Development Server
```bash
npm start
```
The server will start on:
- **Local**: http://localhost:3001
- **Network**: http://0.0.0.0:3001

### Mobile Testing
1. **Start the server**: `npm start`
2. **Find your IP**: Use `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
3. **Access on mobile**: `http://YOUR_IP:3001`

## 📁 Project Structure

```
Kiuma2026/
├── index.html              # Main homepage
├── styles.css              # Mobile-first CSS framework
├── styles-mobile.css       # Mobile-specific components
├── package.json            # Node.js dependencies
├── server.js               # Development server
├── README.md               # This file
├── manifest.json           # PWA manifest
├── logo.png                # App logo
└── js/
    ├── app.js              # Main application logic
    ├── prayer-times.js     # Prayer times management
    └── navigation.js       # Mobile navigation system
```

## 🎨 Mobile-First Design System

### CSS Variables
```css
:root {
    /* Primary Colors */
    --primary-green: #4CAF50;
    --dark-green: #2E7D32;
    
    /* Mobile Spacing */
    --space-xs: 4px;
    --space-sm: 8px;
    --space-md: 16px;
    --space-lg: 24px;
    
    /* Touch Targets */
    --touch-target: 44px;
}
```

### Responsive Breakpoints
- **Small Mobile**: 360px and up (base styles)
- **Large Mobile**: 428px and up
- **Tablet**: 768px and up
- **Desktop**: 1024px and up

## 📱 Mobile Features

### Touch Optimizations
- **Ripple Effects**: Visual feedback on touch
- **Swipe Navigation**: Gesture-based navigation
- **Pull to Refresh**: Content refresh functionality
- **Touch Targets**: Minimum 44px for all interactive elements

### Performance
- **Lazy Loading**: Images and content loaded as needed
- **Optimized Animations**: 60fps smooth animations
- **Minimal JavaScript**: Lightweight and efficient
- **CSS Optimizations**: Hardware-accelerated transforms

### User Experience
- **Offline Mode**: Works without internet connection
- **Installable**: Can be installed as a PWA
- **Fast Loading**: Optimized for quick startup
- **Smooth Scrolling**: Native mobile scrolling experience

## 🕌 Islamic Content

### Prayer Times
- **Static Schedule**: Pre-configured prayer times
- **Next Prayer**: Countdown to next prayer
- **Prayer Reminders**: Browser notifications
- **Adhan Support**: Audio notifications (optional)

### Educational Content
- **Islamic Character Series**: Values and teachings
- **Quran Integration**: Daily verses and reflection
- **Program Information**: Educational programs
- **Community Activities**: Events and gatherings

## 🔧 Customization

### Adding New Pages
1. Create HTML file in root directory
2. Add navigation link to `nav-menu`
3. Add bottom navigation if needed
4. Update navigation.js routing

### Modifying Prayer Times
Edit `js/prayer-times.js`:
```javascript
this.prayerTimes = {
    fajr: { time: '5:30 AM', azan: 5, iqamah: 15 },
    dhuhr: { time: '12:45 PM', azan: 0, iqamah: 10 },
    // ... other prayers
};
```

### Customizing Colors
Edit `styles.css` variables:
```css
:root {
    --primary-green: #YOUR_COLOR;
    --dark-green: #YOUR_DARK_COLOR;
}
```

## 📊 Browser Support

| Browser | Version | Support |
|---------|---------|---------|
| Chrome | 50+ | ✅ Full |
| Safari | 9+ | ✅ Full |
| Firefox | 45+ | ✅ Full |
| Edge | 14+ | ✅ Full |
| Android | 4.4+ | ✅ Full |
| iOS | 9+ | ✅ Full |

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Deployment Options
1. **Static Hosting**: Upload to any static hosting service
2. **Node.js Server**: Use provided server.js
3. **Docker**: Containerize for cloud deployment
4. **Vercel/Netlify**: Deploy to modern hosting platforms

## 🔧 Development

### Code Structure
- **Mobile-First CSS**: Progressive enhancement approach
- **Modular JavaScript**: Separate concerns in different files
- **Semantic HTML5**: Proper HTML structure
- **Accessibility**: WCAG 2.1 AA compliant

### Testing
- **Mobile Devices**: Test on actual mobile devices
- **Browser DevTools**: Use device emulation
- **Network Throttling**: Test on slow connections
- **Accessibility**: Test with screen readers

## 📞 Support

For issues and support:
- **GitHub Issues**: [Repository Issues](https://github.com/okulloabdulsalam-eng/kiuma_2025/issues)
- **Email**: info@kiuma.org
- **Website**: https://kiuma.org

## 📄 License

MIT License - Feel free to use and modify for your Islamic organization.

## 🙏 Acknowledgments

- **KIUMA Community**: For feedback and support
- **Islamic Scholars**: For guidance on content
- **Web Community**: For mobile-first best practices

---

**KIUMA 2026** - Serving the Muslim community with modern, mobile-first technology 🕌📱
