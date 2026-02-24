# API-Mirror - Shadow & Zombie API Detection Platform

A modern, beautiful web application for detecting shadow APIs and zombie endpoints in your API infrastructure. Built with React, TypeScript, and Tailwind CSS.

## 🎯 Overview

API-Mirror passively observes real traffic and continuously reconciles it against your declared API contract. The system trusts traffic, not documentation.

**One-Line Positioning:** API-Mirror shows you the APIs you actually have — not the ones you think you have.

## ✨ Features

### Core Capabilities

- **Shadow API Detection** - Find undocumented endpoints that are active but not in your OpenAPI spec
- **Zombie API Killer** - Identify endpoints unused for 90+ days but still reachable
- **API Drift Detection** - Detect behavioral changes even when endpoints exist
- **Shadow Auth Detection** - Find endpoints missing auth enforcement
- **Risk Prioritization** - AI-powered risk scoring
- **Compliance & Audit** - Auto-generate reports mapped to SOC 2, ISO 27001, NIST 800-53

### UI/UX Highlights

- **Modern & Clean Design** - High contrast for readability and accessibility
- **Responsive Layout** - Works seamlessly on desktop, tablet, and mobile
- **Smooth Animations** - Subtle motion effects using Framer Motion
- **Professional Typography** - Inter font family for optimal readability
- **Consistent Spacing** - Defined spacing scale throughout
- **Touch-Friendly** - Optimized for mobile interactions

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Modern web browser

### Installation

1. Clone or navigate to the project directory:
```bash
cd "API Mirror"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
API Mirror/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── RiskChart.tsx    # Risk score trend visualization
│   │   ├── ShadowAPITable.tsx  # Shadow API detection table
│   │   ├── StatCard.tsx     # Statistics card component
│   │   ├── TrafficChart.tsx # Traffic overview chart
│   │   └── ZombieAPITable.tsx  # Zombie API detection table
│   ├── pages/               # Page components
│   │   ├── Dashboard.tsx    # Main dashboard page
│   │   └── LandingPage.tsx  # Landing/home page
│   ├── App.tsx              # Main app component with routing
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles and Tailwind imports
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── vite.config.ts           # Vite build configuration
```

## 🎨 Design System

### Colors

- **Primary**: Blue (`#0ea5e9`) - Main brand color
- **Danger**: Red (`#ef4444`) - Critical alerts, shadow APIs
- **Warning**: Orange (`#f59e0b`) - Warnings, zombie APIs
- **Success**: Green (`#22c55e`) - Positive indicators

### Typography

- **Font Family**: Inter (primary), JetBrains Mono (code)
- **Scale**: Responsive typography with defined sizes

### Spacing

- Consistent spacing scale: 4px base unit
- Responsive spacing for mobile/tablet/desktop

## 🛠️ Technology Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Recharts** - Chart library for data visualization
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

### Mobile Optimizations

- Touch-friendly button sizes (minimum 44x44px)
- Collapsible sidebar navigation
- Responsive grid layouts
- Optimized typography scaling
- Mobile-first approach

## 🎯 Key Pages

### Landing Page (`/`)

- Hero section with value proposition
- Feature grid showcasing capabilities
- Problem statement section
- Call-to-action sections
- Modern, professional design

### Dashboard (`/dashboard`)

- Real-time statistics cards
- Interactive charts (Risk Score, Traffic Overview)
- Shadow API detection table
- Zombie API detection table
- Responsive sidebar navigation
- Search and filter capabilities

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

- TypeScript strict mode enabled
- ESLint for code quality
- Consistent component structure
- Functional components with hooks

## 📊 Build Verification

The project has been verified to build successfully:
- ✅ TypeScript compilation passes
- ✅ No linting errors
- ✅ Production build completes
- ✅ All dependencies resolved

## 🚧 Future Enhancements

Based on the original specification, future enhancements could include:

1. **Backend Integration** - Connect to actual API detection services
2. **Real-time Updates** - WebSocket integration for live data
3. **Advanced Filtering** - More sophisticated search and filter options
4. **Export Functionality** - PDF/CSV report generation
5. **User Authentication** - SSO integration (Auth0, Okta, etc.)
6. **Multi-tenant Support** - Organization and project scopes
7. **API Drift Details** - Expanded drift detection UI
8. **Compliance Reports** - Detailed compliance report generation

## 📝 Documentation Process

### Build Steps Completed

1. ✅ **Project Setup** - Initialized React + TypeScript + Vite project
2. ✅ **Dependencies** - Installed all required packages
3. ✅ **Landing Page** - Created beautiful, modern landing page
4. ✅ **Dashboard Layout** - Built responsive dashboard with sidebar
5. ✅ **Components** - Created all UI components (tables, charts, cards)
6. ✅ **Routing** - Implemented React Router for navigation
7. ✅ **Styling** - Applied Tailwind CSS with custom design system
8. ✅ **Animations** - Added Framer Motion animations
9. ✅ **Responsive Design** - Ensured mobile/tablet/desktop compatibility
10. ✅ **Build Verification** - Tested and verified production build

### Code Quality

- All TypeScript errors resolved
- No linting errors
- Consistent code style
- Proper component structure
- Type-safe implementations

## 📄 License

This project is part of the API-Mirror platform specification.

## 🤝 Contributing

This is a frontend implementation based on the API-Mirror specification document. For backend integration and full platform deployment, refer to the original architecture document.

---

**Built with ❤️ for API Security and Compliance**
