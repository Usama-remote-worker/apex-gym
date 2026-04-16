# APEX GYM - Premium Gym Website

A professional, high-quality HTML website for a premium gym brand in New York. This is a fully responsive, modern website designed to showcase fitness facilities, services, pricing, and membership options.

## 🎯 Project Overview

APEX GYM is a luxury fitness brand website featuring:
- Premium design with modern UI/UX
- Fully responsive layout (mobile, tablet, desktop)
- Multiple pages with comprehensive information
- Interactive forms and contact options
- Professional branding with gold and accent colors
- Smooth animations and transitions

## 📁 Project Structure

```
max gym/
├── index.html              # Home page
├── about.html              # About the gym
├── services.html           # Services and classes
├── pricing.html            # Membership pricing and plans
├── contact.html            # Contact and location info
├── css/
│   └── style.css          # Main stylesheet (responsive design)
├── js/
│   └── script.js          # JavaScript functionality
├── assets/
│   └── images/            # Image placeholder folder
└── README.md              # This file
```

## 🎨 Design Features

### Color Scheme
- **Primary**: #1a1a1a (Dark Black)
- **Secondary**: #d4a574 (Premium Gold)
- **Accent**: #ff6b35 (Vibrant Orange)
- **Light Background**: #f8f8f8

### Pages

1. **Home (index.html)**
   - Hero section with call-to-action
   - Features showcase
   - Classes overview
   - Member statistics
   - Testimonials
   - Newsletter signup

2. **About (about.html)**
   - Company mission and values
   - Leadership team
   - Facility information
   - Company history

3. **Services (services.html)**
   - Detailed service offerings
   - Personal training packages
   - Group classes
   - Wellness programs
   - Class schedule
   - Premium amenities

4. **Pricing (pricing.html)**
   - Three membership tiers (Starter, Professional, Elite)
   - Personal training packages
   - Annual membership benefits
   - FAQ section

5. **Contact (contact.html)**
   - Contact form
   - Location and hours
   - Map placeholder
   - Transportation directions
   - Social media links

## 🚀 Features

### Responsive Design
- Mobile-first approach
- Hamburger menu for mobile devices
- Optimized for all screen sizes
- Tablet and desktop layouts

### Interactive Elements
- Smooth scrolling navigation
- Form validation
- Mobile menu toggle
- Hover animations
- Intersection observer for scroll animations
- Newsletter subscription

### Professional Components
- Feature cards with icons
- Service listings
- Pricing comparison table
- Team member profiles
- Testimonial carousel
- Contact forms
- FAQ section

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🔧 Getting Started

### Prerequisites
- No build tools required
- Works with any modern web browser
- No external dependencies (uses CDN for Font Awesome icons)

### Installation

1. **Extract or open the project folder**
   ```bash
   cd "max gym"
   ```

2. **Open in a browser**
   - Double-click `index.html` to open in default browser, or
   - Right-click and select "Open with" → Choose your browser

3. **For development**
   - Open in VS Code: `code .`
   - Use Live Server extension for hot reload:
     - Install "Live Server" extension
     - Right-click `index.html` → "Open with Live Server"

## 📝 Content Customization

### Changing Business Information
Edit the following in all HTML files:
- Address: "123 Fitness Ave, Manhattan, NY 10001"
- Phone: "(212) 555-0100"
- Email: "info@apexgym.com"
- Business name: "APEX GYM"

### Updating Pricing
Edit in `pricing.html`:
- Membership prices
- Personal training package prices
- Feature descriptions

### Adding Images
1. Place images in `assets/images/`
2. Reference in HTML: `<img src="assets/images/filename.jpg" alt="description">`

### Modifying Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #1a1a1a;
    --secondary-color: #d4a574;
    --accent-color: #ff6b35;
    /* ... other colors ... */
}
```

## 🎯 Key Pages and Sections

### Hero Section
- Large background with compelling headline
- Call-to-action button
- Professional messaging

### Features Grid
- 4 feature cards with icons
- Responsive layout
- Hover animations

### Pricing Comparison
- Three membership tiers
- Feature comparison
- Most popular badge on middle tier

### Contact Form
- Full validation
- Success messages
- Error handling

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📦 Dependencies

- **Font Awesome Icons**: CDN (https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css)
- **Google Fonts**: Can be added if desired

## ✨ JavaScript Features

- Mobile hamburger menu toggle
- Form validation
- Smooth scroll behavior
- Intersection observer animations
- Newsletter subscription handling
- Notification system

## 🔒 Security Notes

- Contact forms currently log to console
- Implement backend for actual email submissions
- Add CSRF protection when adding backend
- Validate all user inputs server-side

## 📈 SEO Optimization

- Semantic HTML structure
- Meta tags on all pages
- Descriptive image alt text
- Mobile-friendly design
- Fast loading times

## 🎨 Future Enhancements

- Add real images and videos
- Implement backend for contact forms
- Add member portal/login
- Blog section
- Member testimonial videos
- Google Maps integration
- Instagram feed integration
- Event calendar
- Mobile app link

## 📞 Support Information

For inquiries or bookings:
- **Phone**: (212) 555-0100
- **Email**: info@apexgym.com
- **Address**: 123 Fitness Ave, Manhattan, NY 10001
- **Hours**: 24/7 Member Access, Staff Hours: Mon-Fri 6AM-10PM, Sat 7AM-9PM, Sun 7AM-8PM

## 📄 License

This website template is created for APEX GYM. All rights reserved.

---

**Last Updated**: April 2026
**Version**: 1.0
