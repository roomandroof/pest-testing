# SafeGuard Pest Control - Static Website

## Complete Static HTML/CSS/JS Website

This is a fully functional, professional pest control website built with pure HTML, CSS, and JavaScript (no frameworks required).

---

## 📁 Website Files

### HTML Pages (5 Complete Pages)
1. **index.html** - Home page with hero slider, services, testimonials, blog section, and protection plans
2. **about.html** - About Us page with mission, values, and company stats
3. **services.html** - Detailed services page with pest control information
4. **contact.html** - Contact page with form, contact info, and FAQ
5. **terms.html** - Terms & Conditions page with complete legal information

### CSS
- **styles.css** - Complete stylesheet with all responsive styles

### JavaScript
- **script.js** - All interactive functionality including:
  - Hero image slider (auto-rotating)
  - Mobile menu toggle
  - Contact form handling
  - Smooth scrolling
  - Scroll animations
  - Active navigation highlighting

---

## ✨ Key Features

### 🎨 Hero Slider
- **3 rotating slides** with beautiful background images
- Auto-plays every 5 seconds
- Previous/Next arrow controls
- Dot navigation indicators
- Pauses on hover
- Fully responsive

### 📝 Blog Section (Home Page)
- **3 Professional Blog Posts:**
  1. "10 Essential Spring Pest Prevention Tips for Homeowners" (Prevention Tips)
  2. "Early Warning Signs of Termite Damage Every Homeowner Should Know" (Pest Identification)
  3. "Pet-Safe Pest Control: What Every Pet Owner Needs to Know" (Safety Guide)
- Hover effects with card lift
- Featured images with zoom
- Author information
- Publication dates and read times
- Responsive 3-column grid

### 🐜 Services Covered
- Ant Control
- Cockroach Control
- Rodent Control (Mice & Rats)
- Spider Control
- Termite Control
- Mosquito Control

### 💼 Professional Features
- Same-day service messaging
- Licensed & insured credentials
- EPA-approved products
- Family & pet-safe solutions
- Free inspection offers
- Protection plans
- Customer testimonials
- Trust signals and badges

---

## 📱 Responsive Design

### Breakpoints
- **Mobile:** < 640px
- **Tablet:** 640px - 1023px
- **Desktop:** 1024px+

### Mobile Features
- Hamburger menu
- Stacked hero content
- Single-column layouts
- Touch-friendly buttons
- Optimized images

---

## 🎨 Design System

### Colors
- **Primary Green:** #059669 (emerald-600)
- **Primary Blue:** #1e40af (blue-700)
- **Success Green:** #10b981
- **Warning Red:** #dc2626
- **Neutral Gray:** #6b7280
- **Light Background:** #f9fafb
- **White:** #ffffff

### Typography
- **Font Family:** System fonts (-apple-system, BlinkMacSystemFont, Segoe UI, Roboto)
- **Hero Title:** 2.5rem - 4rem (responsive)
- **Section Title:** 2.25rem
- **Body Text:** 1rem
- **Small Text:** 0.875rem

---

## 🚀 How to Use

### Option 1: Open Directly
Simply open any HTML file in a web browser:
1. Double-click `index.html`
2. Navigate using the menu

### Option 2: Local Server (Recommended)
For best results, run with a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js
npx http-server
```

Then visit: `http://localhost:8000`

---

## 📄 Page Breakdown

### 🏠 index.html (Home)
**Sections:**
- Hero Slider (3 slides)
- Services Overview (6 services)
- Why Choose Us
- Trust Signals
- Customer Testimonials
- Blog Section (3 posts)
- Protection Plans
- Call-to-Action
- Footer

### ℹ️ about.html (About Us)
**Sections:**
- Hero Banner
- Mission Statement
- Company Stats (18+ years, 50,000+ homes, 98% satisfaction)
- Core Values (Safety, Excellence, Care, Precision)
- Commitment Section
- Footer

### 🛠️ services.html (Services)
**Sections:**
- Hero Banner
- Detailed Service Information:
  - Ant Control
  - Cockroach Control
  - Rodent Control
  - Termite Control
- Additional Services
- Call-to-Action
- Footer

### 📞 contact.html (Contact)
**Sections:**
- Hero Banner
- Contact Information (Phone, Email, Address, Hours)
- Request Form (Name, Email, Phone, Service, Message)
- Service Areas (4 regions)
- FAQ Section
- Footer

### 📋 terms.html (Terms & Conditions)
**Sections:**
- Hero Banner
- Complete Terms (14 sections):
  1. Service Agreement
  2. Payment Terms
  3. Cancellation & Refund Policy
  4. Customer Responsibilities
  5. Liability & Warranties
  6. Privacy & Confidentiality
  7. Warranties & Guarantees
  8. Dispute Resolution
  9. Termination of Service
  10. Force Majeure
  11. Changes to Terms
  12. Governing Law
  13. Severability
  14. Entire Agreement
- Footer

---

## 🎯 SEO Features

- Semantic HTML5 structure
- Meta descriptions on all pages
- Keyword-rich content
- Heading hierarchy (H1, H2, H3)
- Alt text for images
- Internal linking
- Mobile-friendly design
- Fast loading times

---

## ♿ Accessibility

- Keyboard navigation support
- ARIA labels where needed
- Sufficient color contrast
- Focus states on interactive elements
- Readable font sizes
- Screen reader friendly structure

---

## 📊 Interactive Elements

### Hero Slider
```javascript
// Auto-rotates every 5 seconds
// Previous/Next controls
// Dot navigation
// Pauses on hover
```

### Mobile Menu
```javascript
// Toggle on/off
// Auto-closes on link click
// Smooth transitions
```

### Contact Form
```javascript
// Form validation
// Success message display
// Auto-reset after submission
```

### Scroll Animations
```javascript
// Cards fade in on scroll
// Smooth transitions
// Intersection Observer API
```

---

## 🎨 Animation Effects

- **Hover effects** on cards (lift + shadow)
- **Image zoom** on blog cards
- **Fade transitions** on hero slider
- **Smooth scrolling** for anchor links
- **Scroll-triggered** card animations

---

## 🔧 Customization

### Change Colors
Edit `styles.css` and replace color values:
```css
/* Primary green */
#059669 → Your color

/* Primary blue */
#1e40af → Your color
```

### Change Content
Edit HTML files directly - all content is in plain HTML.

### Change Images
Replace image URLs in HTML files with your own images.

### Modify Slider Timing
Edit `script.js`:
```javascript
slideInterval = setInterval(nextSlide, 5000); // 5000ms = 5 seconds
```

---

## 📞 Contact Information

**Phone:** (555) 123-4567  
**Email:** info@safeguardpest.com  
**Address:** 123 Main Street, Anytown, USA 12345

---

## 📝 License

This website template is provided for SafeGuard Pest Control. All rights reserved.

---

## ✅ Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📦 What's Included

```
/
├── index.html          # Home page with slider & blog
├── about.html          # About Us page
├── services.html       # Services page
├── contact.html        # Contact page with form
├── terms.html          # Terms & Conditions
├── styles.css          # Complete stylesheet
├── script.js           # All JavaScript functionality
└── README-STATIC-SITE.md  # This file
```

---

## 🎉 Features Summary

✅ 5 Complete HTML pages  
✅ Fully responsive design  
✅ Hero image slider (3 slides)  
✅ Blog section (3 posts)  
✅ Mobile menu  
✅ Contact form  
✅ Smooth animations  
✅ SEO optimized  
✅ No dependencies  
✅ Pure HTML/CSS/JS  
✅ Professional design  
✅ Trust-building elements  
✅ Call-to-action sections  
✅ Customer testimonials  

---

**Built with ❤️ for SafeGuard Pest Control**
