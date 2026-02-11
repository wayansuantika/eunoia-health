# Eunoia Health - Product Portfolio Website

A modern, interactive product portfolio website built with **Next.js**, **React**, **Framer Motion**, and **Tailwind CSS**. Features a beautiful carousel-based product showcase with floating interactive symbols, animated modals, and responsive design.

## 🚀 Features

### Landing Experience
- **Featured Product Display**: One product prominently displayed in the center
- **Dynamic Background Colors**: Background automatically matches each product's theme color
- **Creative Typography**: Smooth animations and transitions for titles and descriptions
- **Full-Screen Showcase**: Immersive full-height product display

### Interactive Floating Symbols
Three animated floating buttons around the product:
- **Details Button (ℹ️)** - Shows product information in a modal
- **Components Button (⚙️)** - Displays ingredients and components
- **Order Button (🛒)** - Opens WhatsApp chat for ordering

### Product Carousel
- **Swipe Navigation**: Drag/swipe left/right on mobile
- **Arrow Navigation**: Desktop arrow buttons for easy navigation
- **Smooth Transitions**: Spring-based animations
- **Pagination Dots**: Visual indicators with click-to-navigate
- **Auto-Color Update**: Background updates with each product

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation & Running

1. **Navigate to project**:
   ```bash
   cd eunoia-health
   ```

2. **Install dependencies** (already done):
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open browser**:
   - Visit [http://localhost:3000](http://localhost:3000)

## 🎯 Customization

### Update Product Data
Edit `lib/products.ts`:
- Add/remove products
- Update colors, names, descriptions, WhatsApp links

### Customize Colors
Edit `tailwind.config.ts`:
- Add new color themes
- Modify existing colors
- Update gradient colors in components

### Replace Product Images
- Add images to `public/images/`
- Update image paths in `lib/products.ts`
- Supported formats: SVG, PNG, JPG

## 📱 Features

- **Responsive Design**: Mobile, tablet, desktop optimized
- **Smooth Animations**: Framer Motion throughout
- **Glassmorphism Modals**: Modern UI with backdrop blur
- **Touch Gestures**: Swipe on mobile, arrow on desktop
- **TypeScript**: Full type safety
- **Image Optimization**: Next.js Image component
- **Fast Performance**: Built-in optimizations

## 📦 Tech Stack

- Next.js 16.1.6
- React with Hooks
- Framer Motion
- Tailwind CSS
- TypeScript

## 🛠️ Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

---

**Built with ❤️ using Next.js, React, Framer Motion, and Tailwind CSS**
