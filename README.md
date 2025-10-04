# 🧠 Cerebral

<div align="center">

![Cerebral Landing Page](public/opengraph-image.png)

**Experience the future of AI conversations with Cerebral**

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.0-0055FF?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)

[🚀 Live Demo](https://cerebral.vercel.app) • [📖 Documentation](#documentation) • [🐛 Report Bug](https://github.com/AlainKwishima/cerebral/issues) • [✨ Request Feature](https://github.com/AlainKwishima/cerebral/issues)

</div>

---

## ✨ What is Cerebral?

Cerebral is a cutting-edge AI SaaS landing page that showcases the future of artificial intelligence conversations. Built with modern web technologies and featuring stunning animations, it demonstrates how AI can revolutionize productivity and workflow optimization.

### 🎯 Key Features

- **🚀 Futuristic Design**: Modern, space-age UI with animated elements
- **📱 Fully Responsive**: Optimized for all devices and screen sizes
- **⚡ Lightning Fast**: Built with Next.js 15 for optimal performance
- **🎨 Beautiful Animations**: Smooth transitions powered by Framer Motion
- **🔧 Developer Friendly**: Clean, maintainable code with TypeScript
- **📧 Waitlist Integration**: Built-in email collection system
- **🎭 Interactive Elements**: Mouse-following animations and parallax effects

---

## 🛠️ Tech Stack

<div align="center">

| Category | Technology | Version | Purpose |
|----------|------------|---------|---------|
| **Framework** | [Next.js](https://nextjs.org/) | 15.3.3 | React framework with SSR/SSG |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | 5.0+ | Type-safe JavaScript |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | 4.0 | Utility-first CSS framework |
| **UI Components** | [Shadcn/ui](https://ui.shadcn.com/) | Latest | Beautiful, accessible components |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) | 11.0 | Production-ready motion library |
| **Icons** | [Lucide React](https://lucide.dev/) | Latest | Beautiful & consistent icons |

</div>

---

## 🚀 Quick Start

### Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (18.0 or higher)
- [pnpm](https://pnpm.io/) (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/AlainKwishima/cerebral.git
   cd cerebral
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
# Build for production
pnpm build

# Start production server
pnpm start

# Or run both commands
pnpm build && pnpm start
```

---

## 📁 Project Structure

```
cerebral/
├── 📁 src/
│   ├── 📁 app/                    # Next.js app directory
│   │   ├── 📄 layout.tsx          # Root layout
│   │   ├── 📄 page.tsx            # Home page
│   │   └── 📁 waitlist/           # Waitlist page
│   │       └── 📄 page.tsx        # Email signup form
│   ├── 📁 components/              # Reusable components
│   │   ├── 📁 ui/                 # Shadcn/ui components
│   │   ├── 📄 hero-section.tsx    # Hero section with animations
│   │   ├── 📄 features-section.tsx # Features showcase
│   │   ├── 📄 pricing-section.tsx # Pricing plans
│   │   ├── 📄 site-header.tsx     # Navigation header
│   │   └── 📄 site-footer.tsx     # Footer component
│   ├── 📁 hooks/                  # Custom React hooks
│   ├── 📁 lib/                    # Utility functions
│   └── 📁 assets/                 # Static assets
├── 📁 public/                     # Public assets
├── 📄 components.json             # Shadcn/ui configuration
├── 📄 tailwind.config.js          # Tailwind configuration
└── 📄 tsconfig.json              # TypeScript configuration
```

---

## 🎨 Design System

### Color Palette

<div align="center">

| Color | Hex | Usage |
|-------|-----|-------|
| **Violet** | `#8B5CF6` | Primary brand color |
| **Fuchsia** | `#D946EF` | Accent color |
| **Teal** | `#14B8A6` | Secondary accent |
| **Amber** | `#F59E0B` | Highlight color |

</div>

### Typography

- **Font Family**: Inter (Google Fonts)
- **Headings**: Bold, large sizes with gradient text effects
- **Body**: Clean, readable text with proper contrast

---

## 🔧 Customization

### Branding

To customize the branding for your own project:

1. **Update site configuration** in `src/site-config.ts`
2. **Replace logo assets** in `src/assets/images/`
3. **Modify color scheme** in `tailwind.config.js`
4. **Update content** in component files

### Adding New Sections

1. Create a new component in `src/components/`
2. Import and add to `src/app/page.tsx`
3. Style with Tailwind CSS classes
4. Add animations with Framer Motion

---

## 📱 Features Breakdown

### 🎭 Animations & Interactions

- **Mouse-following globes**: Interactive elements that respond to cursor movement
- **Orbital animations**: Rotating circles with different speeds and directions
- **Parallax scrolling**: Elements move at different speeds during scroll
- **Smooth transitions**: All state changes are animated
- **Loading states**: Beautiful loading indicators

### 📧 Waitlist System

- **Email validation**: Client-side form validation
- **Success states**: Confirmation messages with animations
- **Responsive design**: Works perfectly on all devices
- **Accessibility**: Proper ARIA labels and keyboard navigation

### 🎨 Visual Elements

- **Gradient backgrounds**: Radial gradients with multiple color stops
- **Glass morphism**: Backdrop blur effects on cards
- **Custom borders**: Gradient borders with conic gradients
- **Icon integration**: Lucide React icons throughout

---

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy with zero configuration

### Other Platforms

- **Netlify**: Works out of the box
- **AWS Amplify**: Full-stack deployment
- **Railway**: Simple deployment
- **Docker**: Containerized deployment

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines

- Follow the existing code style
- Add TypeScript types for new features
- Test your changes thoroughly
- Update documentation as needed

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Design Inspiration**: [Brainwave AI Landing Page Kit](https://ui8.net/ui8/products/brainwave-ai-landing-page-kit) by UI8
- **Icons**: [Lucide React](https://lucide.dev/) for beautiful, consistent icons
- **Components**: [Shadcn/ui](https://ui.shadcn.com/) for accessible UI components
- **Animations**: [Framer Motion](https://www.framer.com/motion/) for smooth animations

---

## 📞 Support

- **Email**: [your-email@example.com](mailto:your-email@example.com)
- **GitHub Issues**: [Report a bug](https://github.com/AlainKwishima/cerebral/issues)
- **Discord**: [Join our community](https://discord.gg/your-server)

---

<div align="center">

**Made with ❤️ by [Alain Kwishima](https://github.com/AlainKwishima)**

[⭐ Star this repo](https://github.com/AlainKwishima/cerebral) • [🐛 Report Bug](https://github.com/AlainKwishima/cerebral/issues) • [✨ Request Feature](https://github.com/AlainKwishima/cerebral/issues)

</div>