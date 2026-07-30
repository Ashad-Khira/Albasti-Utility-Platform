# Albasti Utility Platform

> Production-ready, ultra-fast, modern free online utility platform for developers, creators, students, and professionals worldwide.

![Albasti Utility Platform](https://albasti.qzz.io/og-image.png)

## ⚡ Highlights & Features

- **🚀 Sub-Millisecond Speed**: 100% Client-Side browser processing guarantees zero latency, offline readiness, and instant feedback.
- **🔒 Absolute Privacy**: Your JSON, passwords, JWT tokens, and financial data never leave your browser sandbox.
- **🎨 Stripe/Linear/Vercel Aesthetic**: Modern typography, rounded cards, sleek glassmorphism, subtle micro-animations, and seamless Dark/Light/System theme persistence.
- **🔍 Instant Command Search**: Press `⌘K` or `/` to search across 60+ tools by title, category, keywords, or description.
- **SEO & Schema Engine**: Automated meta title, description, OpenGraph, Twitter Cards, BreadcrumbList JSON-LD, FAQPage JSON-LD, and `sitemap.xml` generation.
- **🔌 Scalable Plugin Architecture**: Designed so adding tool #101 requires creating a single module without editing existing routing or framework logic.

---

## 🛠️ Tech Stack

- **Core**: React 18, Vite 6, TypeScript 5
- **Styling**: Tailwind CSS, CSS Variables, Glassmorphism
- **Icons**: Lucide React
- **Animations**: Framer Motion, Canvas Confetti
- **SEO**: React Helmet Async, Schema.org JSON-LD
- **Utilities**: Crypto-JS, JS-YAML, SQL Formatter, Cronstrue, Diff

---

## 📂 Project Structure

```text
Albasti-Utility-Platform/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/
│   └── generate-sitemap.js       # Automated XML Sitemap Generator
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── AdPlaceholder.tsx # Layout-stable AdSense containers
│   │   │   └── SearchModal.tsx   # Instant Cmd+K search modal
│   │   ├── layout/
│   │   │   ├── Navbar.tsx        # Sticky glassmorphic header
│   │   │   └── Footer.tsx        # Complete footer with legal links
│   │   ├── seo/
│   │   │   └── SEOHead.tsx       # Helmet & Schema.org JSON-LD generator
│   │   └── tools/
│   │       └── ToolShell.tsx     # Unified shell wrapper with actions & FAQs
│   ├── context/
│   │   └── ThemeContext.tsx      # Dark / Light / System theme context
│   ├── pages/
│   │   ├── HomePage.tsx          # Hero, category cards, trending tools
│   │   ├── CategoryPage.tsx      # Category filtering page
│   │   ├── AllToolsPage.tsx      # Full tools catalog
│   │   ├── ToolPageWrapper.tsx   # Dynamic route handler (/tools/:slug)
│   │   └── StaticPages.tsx       # About, Privacy, Terms, Contact, Disclaimer
│   ├── tools/
│   │   ├── developer/            # JSON, Base64, JWT, Hash, Dev Converters
│   │   ├── finance/              # GST, Loan EMI, Compound Interest, Forex
│   │   ├── ai/                   # Token Estimator, Master Prompt Generator
│   │   └── registry.tsx          # Central Plugin Registry
│   ├── types/
│   │   └── tool.ts               # TypeScript interfaces
│   ├── utils/
│   │   └── iconHelper.tsx        # Lucide dynamic icon resolver
│   ├── App.tsx                   # Routes & Scroll Restoration
│   ├── index.css                 # Theme tokens & glassmorphic utilities
│   └── main.tsx
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 🔌 How to Add a New Tool (Plugin System)

Adding a new tool (e.g. `qr-code-generator`) is modular:

1. Create your tool component under `src/tools/<category>/MyNewTool.tsx`:
```tsx
export const MyNewToolComponent: React.FC = () => {
  return <div>Your Interactive Utility UI</div>;
};
```

2. Register its metadata in `src/tools/registry.tsx`:
```tsx
{
  id: 'qr-code-generator',
  slug: 'qr-code-generator',
  title: 'QR Code Generator',
  category: 'developer',
  description: 'Generate customizable QR codes for links, Wi-Fi, and contact details.',
  keywords: ['qr code', 'generate qr', 'link qr'],
  icon: 'QrCode',
  component: MyNewToolComponent,
  faqs: [
    { question: 'Are generated QR codes permanent?', answer: 'Yes, static QR codes do not expire.' }
  ]
}
```

The tool will automatically appear in search results, category pages, trending lists, SEO schema, and sitemap!

---

## 🚀 Getting Started Locally

```bash
# Clone repository
git clone https://github.com/albasti/albasti-utility-platform.git
cd Albasti-Utility-Platform

# Install dependencies
npm install

# Run development server
npm run dev

# Generate Sitemap
npm run generate-sitemap

# Build for production
npm run build
```

---

## 🌐 Production Deployment

The project builds to static assets in `dist/` and can be deployed directly to Cloudflare Pages, Vercel, Netlify, or any static hosting platform.

- **Initial Domain**: `albasti.qzz.io`
- **Build Output**: `dist/`
