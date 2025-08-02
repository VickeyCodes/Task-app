# TaskFlow - One-Page Task Management App Website

A modern, responsive one-page website for TaskFlow, a fictional task management application. Built with HTML5, CSS3, and JavaScript featuring smooth scroll animations, responsive design, and modern UI components.

## Features

### 🎨 Design & UI
- **Modern Design**: Clean, professional layout with gradient backgrounds and smooth transitions
- **Responsive Layout**: Optimized for mobile, tablet, and desktop screens
- **Interactive Elements**: Hover effects, animations, and smooth transitions
- **Custom App Mockup**: Visual representation of the TaskFlow app interface

### 📱 Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Optimized typography for all screen sizes
- Touch-friendly navigation

### ✨ Animations & Interactions
- **Scroll Animations**: Sections animate into view while scrolling
- **Staggered Animations**: Cards appear with sequential timing
- **Parallax Effects**: Subtle background movement on scroll
- **Hover Effects**: Interactive buttons and cards
- **Scroll Progress Bar**: Visual indicator of page scroll position
- **Typing Effect**: Animated hero title text
- **Ripple Effects**: Button click animations

### 🔧 Sections Included
1. **Hero Section**: App name, tagline, CTA button, and app mockup
2. **Features Section**: 3 key features with icons and descriptions
3. **Reviews Section**: Customer testimonials with ratings and photos
4. **Pricing Section**: 3 pricing tiers (Free, Pro, Team)
5. **Footer**: Contact links and social media icons

## Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with Flexbox/Grid, animations, and responsive design
- **JavaScript (ES6+)**: Interactive features and scroll animations
- **Font Awesome**: Icons for UI elements
- **Google Fonts**: Inter font family for modern typography
- **Unsplash**: High-quality user profile images

## File Structure

```
Task App/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and animations
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## Getting Started

1. **Clone or Download**: Get all the files in the same directory
2. **Open in Browser**: Simply open `index.html` in any modern web browser
3. **Local Server** (Optional): For best experience, serve via local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using VS Code Live Server extension
   Right-click index.html -> "Open with Live Server"
   ```

## Customization Guide

### 🎨 Colors & Branding
Edit the CSS variables and color values in `styles.css`:

```css
/* Primary Colors */
--primary-color: #4f46e5;    /* Blue */
--secondary-color: #fbbf24;  /* Yellow */
--accent-color: #7c3aed;     /* Purple */

/* Background Gradients */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### 📝 Content Updates
**Hero Section**:
- Update app name in `index.html` (line ~15)
- Modify tagline and description
- Change CTA button text

**Features Section**:
- Replace icons using Font Awesome classes
- Update feature titles and descriptions
- Modify the 3-column grid layout

**Reviews Section**:
- Replace testimonial text
- Update customer names and titles
- Change profile images (use Unsplash URLs)

**Pricing Section**:
- Modify pricing tiers and features
- Update prices and billing periods
- Change feature lists for each plan

### 🔧 Animations
Customize animation timing in `script.js`:
```javascript
// Stagger delay between animated elements
setTimeout(() => {
    child.classList.add('animate');
}, index * 150); // Change 150 to adjust timing
```

Modify CSS animation durations:
```css
.animate-on-scroll {
    transition: all 0.8s ease; /* Change duration */
}
```

### 📱 Responsive Breakpoints
Adjust responsive design in `styles.css`:
```css
@media (max-width: 768px) { /* Tablet */ }
@media (max-width: 480px) { /* Mobile */ }
```

## Browser Support

- ✅ Chrome (60+)
- ✅ Firefox (60+)
- ✅ Safari (12+)
- ✅ Edge (79+)
- ⚠️ Internet Explorer (Not supported)

## Performance Optimizations

- **CSS**: Optimized animations using `transform` and `opacity`
- **JavaScript**: Intersection Observer API for efficient scroll detection
- **Images**: Optimized external image loading from Unsplash
- **Fonts**: Google Fonts with display=swap for faster loading

## Accessibility Features

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Screen reader friendly content
- High contrast color ratios

## SEO Ready

- Semantic HTML5 structure
- Meta tags for social sharing
- Descriptive alt text for images
- Structured content hierarchy

## Future Enhancements

Consider adding these features:
- Dark mode toggle
- Multi-language support
- Contact form functionality
- Blog section integration
- Newsletter signup
- Advanced animations with libraries like Framer Motion or GSAP

## License

This project is open source and available under the MIT License.

## Credits

- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Inter)
- **Images**: Unsplash
- **Inspiration**: Modern SaaS landing pages

---

**Note**: This is a static website template. For production use, consider adding:
- Backend integration for contact forms
- Analytics tracking
- Performance monitoring
- CDN integration for faster loading
