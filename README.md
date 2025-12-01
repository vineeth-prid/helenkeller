# Helen Keller Society for the Disabled - Website

A vibrant, modern, and fully responsive 4-page static website for Helen Keller Society for the Disabled.

## 🌟 Features

- **4 Beautiful Pages**: Home, About Us, Services, and Donate
- **Vibrant Design**: Warm color palette with bright oranges, yellows, and purples
- **Fully Responsive**: Optimized for mobile, tablet, and desktop
- **Razorpay Integration**: Secure payment gateway on the Donate page
- **Modern UI**: Clean, accessible design with smooth animations
- **SEO Friendly**: Semantic HTML and meta tags

## 🎨 Design

- **Color Palette**:
  - Primary: #FF6B35 (Bright Orange)
  - Secondary: #FFB703 (Warm Yellow)
  - Accent: #9D4EDD (Soft Purple)
  - Success: #06D6A0 (Fresh Green)
  - Warm Background: #FFF8F0

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- Yarn package manager

### Installation

```bash
cd /app/frontend
yarn install
```

### Running the Application

The application runs automatically via Supervisor. To manually start:

```bash
cd /app/frontend
yarn start
```

The website will be available at: http://localhost:3000

## 🔑 Razorpay Configuration

**IMPORTANT**: To enable donations, update your Razorpay API key:

1. Open `/app/frontend/.env`
2. Replace `your_razorpay_key_id_here` with your actual Razorpay Key ID
3. For testing: Use key starting with `rzp_test_`
4. For production: Use key starting with `rzp_live_`

```env
REACT_APP_RAZORPAY_KEY_ID=rzp_test_YOUR_KEY_HERE
```

**Where to find your keys:**
- Login to [Razorpay Dashboard](https://dashboard.razorpay.com/)
- Go to Settings → API Keys
- Copy your Key ID

After updating, restart the frontend:

```bash
sudo supervisorctl restart frontend
```

## 📄 Pages

### 1. Home
- Hero banner with mission statement
- Service highlights
- Impact statistics
- Call-to-action buttons

### 2. About Us
- Organization story and history
- Vision and mission statements
- Timeline of milestones
- Team member profiles
- Awards and recognition

### 3. Services
- Detailed service descriptions with images
- 8 comprehensive programs:
  - Special Education
  - Vocational Training
  - Healthcare Support
  - Residential Care
  - Parent Training
  - Community Inclusion
  - Advocacy & Awareness
  - Assistive Devices
- Photo gallery
- Contact information

### 4. Donate
- Predefined donation amounts
- Custom amount input
- Donor information form
- Razorpay payment integration
- Impact areas showcase
- Why donate section

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Routing**: React Router v6
- **Styling**: Tailwind CSS 3.4
- **Icons**: React Icons
- **Payment**: Razorpay Checkout
- **Build Tool**: Create React App

## 📱 Responsive Design

The website is fully responsive and tested on:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktops (1024px+)
- Large screens (1440px+)

## ♿ Accessibility

- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- High contrast color ratios
- Screen reader friendly
- Test IDs for automated testing

## 🎯 Testing

All interactive elements include `data-testid` attributes for testing:
- Navigation links
- Buttons
- Form inputs
- Service cards
- Team member cards

## 📧 Contact Information

Update the contact details in the Footer component:
- `/app/frontend/src/components/Footer.js`

Current placeholder:
- Address: 123 Inclusion Avenue, New Delhi, India 110001
- Phone: +91 11 2345 6789
- Email: info@helenkellersociety.org

## 🔧 Customization

### Update Content
- Pages: `/app/frontend/src/pages/`
- Components: `/app/frontend/src/components/`

### Change Colors
- File: `/app/frontend/tailwind.config.js`
- Modify the color values in the `extend` section

### Add Images
Replace image URLs in the page files with your own images.

## 📝 License

© 2024 Helen Keller Society for the Disabled. All rights reserved.

## 🤝 Support

For support or questions, contact: info@helenkellersociety.org

---

**Built with ❤️ for a more inclusive world**
