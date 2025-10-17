# Hashify

A modern, elegant, and interactive Next.js application to convert any string into a SHA-256 hash with customizable themes and colors.

## ✨ Features

- **Text Input**: Enter any text you want to hash with a beautiful, responsive interface
- **Instant Hashing**: Generates a SHA-256 hash of your input on the client-side using Web Crypto API
- **Clear Display**: View the generated hash in a clean, readable format with smooth animations
- **Copy to Clipboard**: Easily copy the hash with a single click and visual feedback
- **🌓 Theme Modes**: 
  - Light mode for daytime use
  - Dark mode for reduced eye strain
  - Auto mode that follows your system preferences
- **🎨 Custom Color Themes**: 
  - Color wheel picker to customize the primary theme color
  - 8 preset color options (Blue, Purple, Pink, Red, Orange, Yellow, Green, Teal)
  - Live preview of color changes
  - Persistent color preferences saved to local storage
- **Modern UI/UX**:
  - Gradient backgrounds with subtle animations
  - Smooth transitions and hover effects
  - Glassmorphism design with backdrop blur
  - Responsive layout for all screen sizes
  - Interactive feedback and micro-animations

## 🚀 Getting Started

To get started, run the development server:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## 🎨 Theme Customization

### Changing Themes
Click the theme toggle button (Sun/Moon/Monitor icon) in the header to switch between:
- **Light Mode**: Bright, clean interface
- **Dark Mode**: Dark background with reduced blue light
- **Auto Mode**: Automatically matches your system preferences

### Customizing Colors
1. Click the palette icon in the header
2. Use the color slider to adjust the hue (0-360°)
3. Or select from one of the preset colors
4. Your preferences are automatically saved

## 🛠️ Tech Stack

- **Next.js 15** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Radix UI** - Accessible UI primitives
- **Lucide Icons** - Beautiful icon set
- **Web Crypto API** - Secure client-side hashing
