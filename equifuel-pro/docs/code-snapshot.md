# EquiFuel Pro - Code Snapshot for External Review

**Generated:** October 20, 2025  
**Project:** Professional Equine Sports Nutrition Management Platform  
**Stack:** FastAPI (Python) + React (TypeScript) + SQLite/PostgreSQL

---

## Table of Contents

### Project Structure
- [File Tree](#file-tree)

### Frontend
- [Package Configuration](#frontend-packagejson)
- [Vite Config](#frontend-viteconfigts)
- [Tailwind Config](#frontend-tailwindconfigjs)
- [HTML Entry Point](#frontend-indexhtml)
- [Main Entry](#frontend-srcmaintsx)
- [Global Styles](#frontend-srcindexcss)
- [App Root](#frontend-srcapptsx)
- [App Shell Layout](#frontend-srccomponentsappshelltsx)
- [Dark Mode Toggle](#frontend-srccomponentsdarkmodetoggle tsx)
- [Store (Zustand)](#frontend-srcstoreusestorets)
- [UI Components](#frontend-ui-components)
- [Pages](#frontend-pages)

### Backend
- [Python Dependencies](#backend-pyprojecttoml)
- [Main API](#backend-appmainpy)
- [Database Models](#backend-appmodelspy)
- [Pydantic Schemas](#backend-appschemaspy)
- [Nutrition Engine](#backend-appenginepy)
- [Tests](#backend-tests)

### Operations
- [Replit Config](#replit-configuration)
- [Nix Environment](#replitni x)

---

## File Tree

```
frontend/README.md
frontend/.gitignore
frontend/eslint.config.js
frontend/public/vite.svg
frontend/src/App.css
frontend/src/assets/react.svg
frontend/src/main.tsx
frontend/src/vite-env.d.ts
frontend/src/components/ui/Table.tsx
frontend/src/components/ui/Toast.tsx
frontend/src/components/ui/Badge.tsx
frontend/src/components/ui/Button.tsx
frontend/src/components/ui/Select.tsx
frontend/src/components/ui/Tabs.tsx
frontend/src/components/ui/Skeleton.tsx
frontend/src/components/ui/Input.tsx
frontend/src/components/ui/Tooltip.tsx
frontend/src/components/ui/Card.tsx
frontend/src/components/ui/StatusCard.tsx
frontend/src/components/ui/Accordion.tsx
frontend/src/components/ui/AnimatedCard.tsx
frontend/src/components/ui/Dialog.tsx
frontend/src/components/ui/LoadingBar.tsx
frontend/src/components/WhatIfPanel.tsx
frontend/src/components/Navbar.tsx
frontend/src/components/OverridesModal.tsx
frontend/src/components/DarkModeToggle.tsx
frontend/src/components/SaltCard.tsx
frontend/src/components/LiveTotals.tsx
frontend/src/components/HorseProfile.tsx
frontend/src/components/DietTables.tsx
frontend/src/components/ScheduleEditor.tsx
frontend/src/components/TimingCard.tsx
frontend/src/components/NutrientBar.tsx
frontend/src/components/RecommendationsAccordion.tsx
frontend/src/components/SkipToContent.tsx
frontend/src/components/Footer.tsx
frontend/src/components/AppShell.tsx
frontend/src/pages/About.tsx
frontend/src/pages/Library.tsx
frontend/src/pages/ForageLots.tsx
frontend/src/pages/DietBuilder.tsx
frontend/src/pages/StyleGuide.tsx
frontend/src/pages/Dashboard.tsx
frontend/src/pages/Results.tsx
frontend/src/store/useStore.ts
frontend/src/contexts/ToastContext.tsx
frontend/src/App.tsx
frontend/src/index.css
frontend/tsconfig.app.json
frontend/tsconfig.json
frontend/tsconfig.node.json
frontend/package-lock.json
frontend/tests/landing.spec.ts
frontend/tests/happy-path.spec.ts
frontend/index.html
frontend/.env
frontend/playwright.config.ts
frontend/vite.config.ts
frontend/vite.config.js
frontend/package.json
frontend/tailwind.config.js
backend/app/__init__.py
backend/app/db.py
backend/app/deps.py
backend/app/config.py
backend/app/seeds.py
backend/app/constants.py
backend/app/schemas_schedule.py
backend/app/safety.py
backend/app/forage_lots.py
backend/app/requirements.py
backend/app/engine.py
backend/app/models.py
backend/app/schemas.py
backend/app/main.py
backend/tests/__init__.py
backend/tests/test_main.py
backend/tests/test_engine.py
backend/tests/test_seeds.py
backend/tests/test_api.py
backend/pytest.ini
backend/poetry.lock
backend/alembic/versions/64d9a2d49da8_initial_migration_with_equine_nutrition_.py
backend/alembic/versions/f20adaeda909_add_forage_lots_table.py
backend/alembic/versions/a6c528aa38bd_add_doping_fields_to_library_supplements.py
backend/alembic/versions/aeea5f02f960_add_share_tokens_table_for_read_only_.py
backend/alembic/README
backend/alembic/script.py.mako
backend/alembic/env.py
backend/alembic.ini
backend/pyproject.toml
backend/equifuel_pro.db
backend/scripts/__init__.py
backend/scripts/seed_db.py
backend/test.db
backend/Makefile
backend/test_timing.py
```

---

## frontend/package.json

```json
{
  "name": "frontend",
  "private": true,
  "scripts": {
    "dev": "vite --host 0.0.0.0",
    "build": "vite build",
    "preview": "vite preview --host 0.0.0.0 --port ${PORT:-4173}",
    "test:e2e": "playwright test"
  },
  "dependencies": {
    "clsx": "^2.1.1",
    "framer-motion": "^12.23.19",
    "lucide-react": "^0.544.0",
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "react-router-dom": "6.26.2",
    "recharts": "^3.2.1",
    "zustand": "4.5.2"
  },
  "devDependencies": {
    "@playwright/test": "1.46.1",
    "@tailwindcss/forms": "^0.5.10",
    "@tailwindcss/typography": "^0.5.18",
    "@types/react": "18.3.5",
    "@types/react-dom": "18.3.0",
    "@vitejs/plugin-react": "4.3.1",
    "tailwindcss": "3.4.10",
    "typescript": "5.4.5",
    "vite": "5.4.6"
  }
}

```

---

## frontend/vite.config.ts

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(path.dirname(fileURLToPath(import.meta.url)), "./src"),
      "@assets": path.resolve(
        path.dirname(fileURLToPath(import.meta.url)),
        "./attached_assets",
      ),
    },
  },
  server: {
    host: "0.0.0.0",
    port: 5000,
  },
});

```

---

## frontend/tailwind.config.js

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        brand: {
          navy: '#0F2D3D',
          teal: '#0AA6A6',
          amber: '#F59E0B',
          green: '#10B981',
          red: '#EF4444',
          50: '#F0FDFA',
          100: '#CCFBF1',
          200: '#99F6E4',
          300: '#5EEAD4',
          400: '#2DD4BF',
          500: '#0AA6A6',
          600: '#0D9488',
          700: '#0F766E',
          800: '#115E59',
          900: '#134E4A',
        },
        slate: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'serif': ['Source Serif Pro', 'Georgia', 'serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
      },
      borderRadius: {
        'sm': '0.25rem',
        'md': '0.375rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'md': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        'lg': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        'xl': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'bounce-subtle': 'bounceSubtle 0.6s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        }
      }
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
  ],
};
```

---

## frontend/index.html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>EquiFuel Pro</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

```

---

## frontend/src/main.tsx

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

```

---

## frontend/src/index.css

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Source+Serif+Pro:wght@400;600;700&display=swap');
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --primary: 174 100% 33%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96%;
    --secondary-foreground: 222.2 84% 4.9%;
    --muted: 210 40% 96%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96%;
    --accent-foreground: 222.2 84% 4.9%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 174 100% 33%;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    --primary: 174 100% 38%;
    --primary-foreground: 222.2 84% 4.9%;
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 174 100% 38%;
  }

  html {
    font-feature-settings: "cv02", "cv03", "cv04", "cv11";
  }

  body {
    @apply bg-background text-foreground font-sans antialiased;
    font-feature-settings: "cv02", "cv03", "cv04", "cv11";
  }

  h1, h2, h3, h4, h5, h6 {
    @apply font-serif font-semibold text-foreground;
  }

  h1 {
    @apply text-4xl leading-tight;
  }

  h2 {
    @apply text-3xl leading-tight;
  }

  h3 {
    @apply text-2xl leading-tight;
  }

  *:focus-visible {
    @apply outline-none ring-2 ring-brand-teal ring-offset-2;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border-width: 0;
  }

  .focus\:not-sr-only:focus {
    position: static;
    width: auto;
    height: auto;
    padding: inherit;
    margin: inherit;
    overflow: visible;
    clip: auto;
    white-space: normal;
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }

  @keyframes loading-bar {
    0% {
      transform: translateX(-100%);
    }
    100% {
      transform: translateX(100%);
    }
  }

  .animate-loading-bar {
    animation: loading-bar 1.5s ease-in-out infinite;
  }
}

@layer components {
  .container {
    @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
  }

  .btn {
    @apply inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium 
           transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2
           disabled:opacity-50 disabled:cursor-not-allowed;
  }

  .btn-primary {
    @apply btn bg-brand-teal text-white hover:bg-brand-700 focus:ring-brand-500
           shadow-md hover:shadow-lg active:scale-[0.98];
  }

  .btn-secondary {
    @apply btn bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 
           focus:ring-slate-500 shadow-sm hover:shadow-md;
  }

  .btn-ghost {
    @apply btn text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:ring-slate-500;
  }

  .btn-lg {
    @apply px-6 py-3 text-base;
  }

  .btn-sm {
    @apply px-3 py-1.5 text-xs;
  }

  .input-field {
    @apply block w-full rounded-lg border-slate-300 bg-white px-3 py-2.5 text-slate-900
           placeholder:text-slate-400 shadow-sm transition-all duration-200
           focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:ring-offset-0
           sm:text-sm hover:border-slate-400;
  }

  .input-error {
    @apply border-red-300 focus:border-red-500 focus:ring-red-500/20;
  }

  .card {
    @apply bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden;
  }

  .card-hover {
    @apply card transition-all duration-200 hover:shadow-md hover:border-slate-300;
  }

  .badge {
    @apply inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium;
  }

  .badge-success {
    @apply badge bg-green-100 text-green-800;
  }

  .badge-warning {
    @apply badge bg-amber-100 text-amber-800;
  }

  .badge-error {
    @apply badge bg-red-100 text-red-800;
  }

  .badge-info {
    @apply badge bg-brand-100 text-brand-800;
  }
}
```

---

## frontend/src/App.tsx

```tsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import AppShell from "./components/AppShell";
import Dashboard from "./pages/Dashboard";
import DietBuilder from "./pages/DietBuilder";
import Results from "./pages/Results";
import Library from "./pages/Library";
import ForageLots from "./pages/ForageLots";
import About from "./pages/About";
import StyleGuide from "./pages/StyleGuide";
import { ToastContainer } from "./components/ui/Toast";
import { ToastProvider, useToastContext } from "./contexts/ToastContext";

function App() {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  );
}

function AppContent() {
  const { toasts, removeToast } = useToastContext();

  return (
    <Router>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/profile" element={<Dashboard />} />
          <Route path="/diet" element={<DietBuilder />} />
          <Route path="/results" element={<Results />} />
          <Route path="/library" element={<Library />} />
          <Route path="/forage-lots" element={<ForageLots />} />
          <Route path="/about" element={<About />} />
          <Route path="/style" element={<StyleGuide />} />
        </Routes>
        <ToastContainer toasts={toasts} onClose={removeToast} />
      </AppShell>
    </Router>
  );
}

export default App;

```

---

## frontend/src/components/AppShell.tsx

```tsx
import React, { useState } from "react";
import { Heart, Github, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import DarkModeToggle from "./DarkModeToggle";
import SkipToContent from "./SkipToContent";
import LoadingBar from "./ui/LoadingBar";
import Footer from "./Footer";
import { useStore } from "../store/useStore";

interface AppShellProps {
  children: React.ReactNode;
}

const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isLoading } = useStore();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <LoadingBar isLoading={isLoading} />
      <SkipToContent />
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="flex h-16 items-center justify-between">
            {/* Brand Logo */}
            <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Heart className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight">EquiFuel Pro</span>
                <span className="text-xs text-muted-foreground -mt-1">Professional Equine Nutrition</span>
              </div>
            </Link>

            {/* Navigation Links */}
            <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
              <Link 
                to="/profile" 
                className="text-foreground/60 hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 rounded-sm px-1"
                aria-label="Go to Horse Profile"
              >
                Horse Profile
              </Link>
              <Link 
                to="/diet" 
                className="text-foreground/60 hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 rounded-sm px-1"
                aria-label="Go to Diet Builder"
              >
                Diet Builder
              </Link>
              <Link 
                to="/results" 
                className="text-foreground/60 hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 rounded-sm px-1"
                aria-label="Go to Results"
              >
                Results
              </Link>
              <Link 
                to="/about" 
                className="text-foreground/60 hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 rounded-sm px-1"
                aria-label="Go to About"
              >
                About
              </Link>
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-3">
              <DarkModeToggle />
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:flex h-10 w-10 items-center justify-center rounded-md border border-input hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Github className="h-4 w-4" />
                <span className="sr-only">GitHub</span>
              </a>
              
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden flex h-10 w-10 items-center justify-center rounded-md border border-input hover:bg-accent hover:text-accent-foreground transition-colors"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-b bg-background">
            <div className="max-w-6xl mx-auto px-4 py-4 space-y-3">
              <Link 
                to="/profile" 
                className="block py-2 text-foreground/60 hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 rounded-sm"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Go to Horse Profile"
              >
                Horse Profile
              </Link>
              <Link 
                to="/diet" 
                className="block py-2 text-foreground/60 hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 rounded-sm"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Go to Diet Builder"
              >
                Diet Builder
              </Link>
              <Link 
                to="/results" 
                className="block py-2 text-foreground/60 hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 rounded-sm"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Go to Results"
              >
                Results
              </Link>
              <Link 
                to="/about" 
                className="block py-2 text-foreground/60 hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 rounded-sm"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Go to About"
              >
                About
              </Link>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block py-2 text-foreground/60 hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 rounded-sm"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Visit GitHub repository"
              >
                GitHub
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-8">
          {children}
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default AppShell;
```

---

## frontend/src/components/DarkModeToggle.tsx

```tsx
import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const DarkModeToggle: React.FC = () => {
  const [isDark, setIsDark] = useState(() => {
    // Check localStorage first, then system preference
    const stored = localStorage.getItem("theme");
    if (stored) {
      return stored === "dark";
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  return (
    <button
      onClick={toggleTheme}
      className="flex h-10 w-10 items-center justify-center rounded-md border border-input hover:bg-accent hover:text-accent-foreground transition-colors"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? (
        <Sun className="h-4 w-4" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </button>
  );
};

export default DarkModeToggle;
```

---

## frontend/src/components/Footer.tsx

```tsx
import React from "react";
import { Link } from "react-router-dom";

// Build metadata - in production this would be set during build
const BUILD_INFO = {
  version: "1.0.0",
  buildDate: new Date().toISOString().split('T')[0],
  gitSha: import.meta.env.VITE_GIT_SHA || "dev",
};

const Footer: React.FC = () => {
  const isDev = import.meta.env.DEV;

  return (
    <footer className="border-t border-border bg-card mt-auto">
      <div className="container py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <span className="font-semibold text-foreground">EquiFuel Pro</span>
            <span>v{BUILD_INFO.version}</span>
            {isDev && (
              <span className="text-xs px-2 py-1 bg-amber-100 text-amber-800 rounded-full">
                DEV MODE
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-4">
            <Link to="/about" className="hover:text-foreground transition-colors">
              About
            </Link>
            {isDev && (
              <Link to="/style" className="hover:text-foreground transition-colors">
                Style Guide
              </Link>
            )}
            <span className="text-xs">
              Build: {BUILD_INFO.buildDate} • {BUILD_INFO.gitSha.substring(0, 7)}
            </span>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-border/50 text-center text-xs text-muted-foreground">
          <p>
            Professional equine sports nutrition analysis. Always consult with a qualified equine nutritionist or veterinarian.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

```

---

## frontend/src/store/useStore.ts

```ts
import { create } from "zustand";

// Types for Horse Profile
export interface HorseProfile {
  name: string;
  age_years: number;
  weight_kg: number;
  activity_level:
    | "maintenance"
    | "light_work"
    | "moderate_work"
    | "heavy_work"
    | "very_heavy_work";
  life_stage: "young" | "mature" | "senior";
  sex: "mare" | "stallion" | "gelding";
  discipline?: "jumping" | "dressage" | "eventing" | "endurance" | "racing" | "general";
  climate?: "temperate" | "hot" | "cold";
}

// Types for Diet Input
export interface ForageItem {
  forage_id: number;
  amount_kg_per_day: number;
  name?: string; // For display purposes
  analysis_json?: Record<string, any>; // For lot analysis
}

export interface FeedItem {
  feed_id: number;
  amount_kg_per_day: number;
  name?: string; // For display purposes
}

export interface SupplementItem {
  supplement_id: number;
  amount_per_day: number;
  unit: "servings" | "g" | "ml";
  name?: string; // For display purposes
  actives_json?: Record<string, number>; // For nutrient content
}

export interface DietInput {
  forages: ForageItem[];
  feeds: FeedItem[];
  supplements: SupplementItem[];
}

// Types for Schedule
export interface MealSlot {
  time_24h: string;
  label: string;
}

export interface Schedule {
  meals: MealSlot[];
  work_blocks: string[];
  timezone: string;
}

// Types for Requirement Overrides
export interface RequirementOverrides {
  sweat_mult?: number;
  vit_e_iu?: number;
}

// Store interface
interface Store {
  // Horse Profile state
  horseProfile: HorseProfile;
  setHorseProfile: (profile: Partial<HorseProfile>) => void;
  resetHorseProfile: () => void;

  // Diet Input state
  dietInput: DietInput;
  setDietInput: (diet: Partial<DietInput>) => void;
  addForage: (forage: ForageItem) => void;
  updateForage: (index: number, forage: Partial<ForageItem>) => void;
  removeForage: (index: number) => void;
  addFeed: (feed: FeedItem) => void;
  updateFeed: (index: number, feed: Partial<FeedItem>) => void;
  removeFeed: (index: number) => void;
  addSupplement: (supplement: SupplementItem) => void;
  updateSupplement: (
    index: number,
    supplement: Partial<SupplementItem>,
  ) => void;
  removeSupplement: (index: number) => void;
  addSaltSupplement: () => void;
  resetDietInput: () => void;

  // Schedule state
  schedule: Schedule;
  setSchedule: (schedule: Schedule) => void;
  resetSchedule: () => void;

  // Requirement Overrides state
  overrides: RequirementOverrides;
  setOverrides: (overrides: Partial<RequirementOverrides>) => void;
  resetOverrides: () => void;

  // UI state
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  error: string | null;
  setError: (error: string | null) => void;
}

// Default values
const defaultHorseProfile: HorseProfile = {
  name: "",
  age_years: 8,
  weight_kg: 500,
  activity_level: "moderate_work",
  life_stage: "mature",
  sex: "gelding",
};

const defaultDietInput: DietInput = {
  forages: [],
  feeds: [],
  supplements: [],
};

const defaultSchedule: Schedule = {
  meals: [
    { time_24h: "06:30", label: "AM" },
    { time_24h: "12:30", label: "Lunch" },
    { time_24h: "18:30", label: "PM" },
  ],
  work_blocks: [],
  timezone: "UTC",
};

const defaultOverrides: RequirementOverrides = {};

// Create the store
export const useStore = create<Store>((set) => ({
  // Horse Profile state
  horseProfile: defaultHorseProfile,
  setHorseProfile: (profile) =>
    set((state) => ({
      horseProfile: { ...state.horseProfile, ...profile },
    })),
  resetHorseProfile: () => set({ horseProfile: defaultHorseProfile }),

  // Diet Input state
  dietInput: defaultDietInput,
  setDietInput: (diet) =>
    set((state) => ({
      dietInput: { ...state.dietInput, ...diet },
    })),

  // Forage management
  addForage: (forage) =>
    set((state) => ({
      dietInput: {
        ...state.dietInput,
        forages: [...state.dietInput.forages, forage],
      },
    })),
  updateForage: (index, forage) =>
    set((state) => ({
      dietInput: {
        ...state.dietInput,
        forages: state.dietInput.forages.map((item, i) =>
          i === index ? { ...item, ...forage } : item,
        ),
      },
    })),
  removeForage: (index) =>
    set((state) => ({
      dietInput: {
        ...state.dietInput,
        forages: state.dietInput.forages.filter((_, i) => i !== index),
      },
    })),

  // Feed management
  addFeed: (feed) =>
    set((state) => ({
      dietInput: {
        ...state.dietInput,
        feeds: [...state.dietInput.feeds, feed],
      },
    })),
  updateFeed: (index, feed) =>
    set((state) => ({
      dietInput: {
        ...state.dietInput,
        feeds: state.dietInput.feeds.map((item, i) =>
          i === index ? { ...item, ...feed } : item,
        ),
      },
    })),
  removeFeed: (index) =>
    set((state) => ({
      dietInput: {
        ...state.dietInput,
        feeds: state.dietInput.feeds.filter((_, i) => i !== index),
      },
    })),

  // Supplement management
  addSupplement: (supplement) =>
    set((state) => ({
      dietInput: {
        ...state.dietInput,
        supplements: [...state.dietInput.supplements, supplement],
      },
    })),
  updateSupplement: (index, supplement) =>
    set((state) => ({
      dietInput: {
        ...state.dietInput,
        supplements: state.dietInput.supplements.map((item, i) =>
          i === index ? { ...item, ...supplement } : item,
        ),
      },
    })),
  removeSupplement: (index) =>
    set((state) => ({
      dietInput: {
        ...state.dietInput,
        supplements: state.dietInput.supplements.filter((_, i) => i !== index),
      },
    })),

  addSaltSupplement: () =>
    set((state) => {
      // Check if salt already exists
      const hasSalt = state.dietInput.supplements.some(supp => 
        supp.name?.toLowerCase().includes("salt") || 
        supp.name?.toLowerCase().includes("nacl")
      );
      
      if (hasSalt) {
        return state; // Don't add if already exists
      }

      const saltSupplement: SupplementItem = {
        supplement_id: Date.now(), // Generate unique ID
        amount_per_day: 28,
        unit: "g",
        name: "Salt (NaCl)",
        actives_json: {
          NaCl_g: 28
        }
      };

      return {
        dietInput: {
          ...state.dietInput,
          supplements: [...state.dietInput.supplements, saltSupplement],
        },
      };
    }),

  resetDietInput: () => set({ dietInput: defaultDietInput }),

  // Schedule state
  schedule: defaultSchedule,
  setSchedule: (schedule) => set({ schedule }),
  resetSchedule: () => set({ schedule: defaultSchedule }),

  // Requirement Overrides state
  overrides: defaultOverrides,
  setOverrides: (overrides) =>
    set((state) => ({
      overrides: { ...state.overrides, ...overrides },
    })),
  resetOverrides: () => set({ overrides: defaultOverrides }),

  // UI state
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
  error: null,
  setError: (error) => set({ error }),
}));

// Helper functions
export const calculateBodyWeightPercent = (
  amountKg: number,
  bodyWeightKg: number,
): number => {
  return (amountKg / bodyWeightKg) * 100;
};

export const calculateKgFromBodyWeightPercent = (
  percent: number,
  bodyWeightKg: number,
): number => {
  return (percent / 100) * bodyWeightKg;
};

```

---

## frontend/src/contexts/ToastContext.tsx

```tsx
import React, { createContext, useContext } from "react";
import { useToast, ToastProps } from "../components/ui/Toast";

interface ToastContextType {
  toasts: ToastProps[];
  removeToast: (id: string) => void;
  showSuccess: (message: string, title?: string) => string;
  showError: (message: string, title?: string) => string;
  showWarning: (message: string, title?: string) => string;
  showInfo: (message: string, title?: string) => string;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { toasts, removeToast, showSuccess, showError, showWarning, showInfo } =
    useToast();

  const value = {
    toasts,
    removeToast,
    showSuccess,
    showError,
    showWarning,
    showInfo,
  };

  return (
    <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
  );
};

export const useToastContext = () => {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error("useToastContext must be used within a ToastProvider");
  }
  return context;
};

export default ToastContext;

```

---

## frontend/src/components/ui/Button.tsx

```tsx
import React from "react";
import { clsx } from "clsx";
import { Loader2 } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

const buttonVariants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-sm hover:shadow-md",
  outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground shadow-sm",
  ghost: "hover:bg-accent hover:text-accent-foreground",
  destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-md",
};

const buttonSizes = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-4 py-2",
  lg: "h-12 px-6 text-lg",
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", loading = false, icon, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={clsx(
          "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          "disabled:pointer-events-none disabled:opacity-50",
          "hover:scale-[1.02] active:scale-[0.98]",
          buttonVariants[variant],
          buttonSizes[size],
          className
        )}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        {!loading && icon && <span className="shrink-0">{icon}</span>}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
```

---

## frontend/src/components/ui/Card.tsx

```tsx
import React from "react";
import { clsx } from "clsx";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={clsx(
        "rounded-lg border bg-card text-card-foreground shadow-sm",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
);
Card.displayName = "Card";

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={clsx("flex flex-col space-y-1.5 p-6", className)}
      {...props}
    >
      {children}
    </div>
  )
);
CardHeader.displayName = "CardHeader";

interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

export const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, children, ...props }, ref) => (
    <h3
      ref={ref}
      className={clsx(
        "text-2xl font-semibold leading-none tracking-tight",
        className
      )}
      {...props}
    >
      {children}
    </h3>
  )
);
CardTitle.displayName = "CardTitle";

interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children: React.ReactNode;
}

export const CardDescription = React.forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, children, ...props }, ref) => (
    <p
      ref={ref}
      className={clsx("text-sm text-muted-foreground", className)}
      {...props}
    >
      {children}
    </p>
  )
);
CardDescription.displayName = "CardDescription";

interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={clsx("p-6 pt-0", className)} {...props}>
      {children}
    </div>
  )
);
CardContent.displayName = "CardContent";

interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={clsx("flex items-center p-6 pt-0", className)}
      {...props}
    >
      {children}
    </div>
  )
);
CardFooter.displayName = "CardFooter";

export default Card;
```

---

## frontend/src/components/ui/Input.tsx

```tsx
import React from "react";
import { clsx } from "clsx";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  unit?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, leftIcon, rightIcon, unit, id, ...props }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-foreground mb-2"
          >
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-muted-foreground">{leftIcon}</span>
            </div>
          )}
          <input
            id={inputId}
            className={clsx(
              "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm",
              "ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium",
              "placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2",
              "focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
              leftIcon && "pl-10",
              (rightIcon || unit) && "pr-10",
              error && "border-destructive focus-visible:ring-destructive",
              className
            )}
            ref={ref}
            {...props}
          />
          {(rightIcon || unit) && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              {unit ? (
                <span className="text-sm text-muted-foreground font-medium">{unit}</span>
              ) : (
                <span className="text-muted-foreground">{rightIcon}</span>
              )}
            </div>
          )}
        </div>
        {error && (
          <p className="text-sm text-destructive mt-2">{error}</p>
        )}
        {helperText && !error && (
          <p className="text-sm text-muted-foreground mt-2">{helperText}</p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

export default Input;
```

---

## frontend/src/components/ui/Select.tsx

```tsx
import React from "react";
import { clsx } from "clsx";
import { ChevronDown } from "lucide-react";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: Array<{ value: string; label: string; disabled?: boolean }>;
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, options, children, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-foreground mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            className={clsx(
              "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm",
              "ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium",
              "placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2",
              "focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
              "appearance-none cursor-pointer",
              error && "border-destructive focus-visible:ring-destructive",
              className
            )}
            ref={ref}
            {...props}
          >
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))}
            {children}
          </select>
          <ChevronDown className="absolute right-3 top-3 h-4 w-4 text-muted-foreground pointer-events-none" />
        </div>
        {error && (
          <p className="text-sm text-destructive mt-2">{error}</p>
        )}
      </div>
    );
  }
);
Select.displayName = "Select";

export default Select;
```

---

## frontend/src/components/ui/Badge.tsx

```tsx
import React from "react";
import { clsx } from "clsx";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "success" | "warning" | "info";
  children: React.ReactNode;
}

const badgeVariants = {
  default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
  secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
  destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
  outline: "text-foreground border border-input",
  success: "border-transparent bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100",
  warning: "border-transparent bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100",
  info: "border-transparent bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100",
};

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = "default", children, ...props }, ref) => (
    <div
      ref={ref}
      className={clsx(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        badgeVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
);
Badge.displayName = "Badge";

export default Badge;

```

---

## frontend/src/components/ui/Tabs.tsx

```tsx
import React, { createContext, useContext, useState } from "react";
import { clsx } from "clsx";

interface TabsContextType {
  activeTab: string;
  setActiveTab: (value: string) => void;
}

const TabsContext = createContext<TabsContextType | undefined>(undefined);

const useTabsContext = () => {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error("Tabs compound components must be used within Tabs");
  }
  return context;
};

interface TabsProps {
  defaultValue: string;
  children: React.ReactNode;
  className?: string;
}

const Tabs: React.FC<TabsProps> = ({ defaultValue, children, className }) => {
  const [activeTab, setActiveTab] = useState(defaultValue);

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div className={clsx("w-full", className)}>
        {children}
      </div>
    </TabsContext.Provider>
  );
};

interface TabsListProps {
  children: React.ReactNode;
  className?: string;
}

export const TabsList: React.FC<TabsListProps> = ({ children, className }) => {
  return (
    <div
      className={clsx(
        "inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground",
        className
      )}
    >
      {children}
    </div>
  );
};

interface TabsTriggerProps {
  value: string;
  children: React.ReactNode;
  className?: string;
}

export const TabsTrigger: React.FC<TabsTriggerProps> = ({ value, children, className }) => {
  const { activeTab, setActiveTab } = useTabsContext();
  const isActive = activeTab === value;

  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium",
        "ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        isActive
          ? "bg-background text-foreground shadow-sm"
          : "hover:bg-background/50 hover:text-foreground",
        className
      )}
      onClick={() => setActiveTab(value)}
    >
      {children}
    </button>
  );
};

interface TabsContentProps {
  value: string;
  children: React.ReactNode;
  className?: string;
}

export const TabsContent: React.FC<TabsContentProps> = ({ value, children, className }) => {
  const { activeTab } = useTabsContext();

  if (activeTab !== value) return null;

  return (
    <div
      className={clsx(
        "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-ring focus-visible:ring-offset-2",
        className
      )}
    >
      {children}
    </div>
  );
};

export default Tabs;
```

---

## frontend/src/components/ui/Tooltip.tsx

```tsx
import React, { useState } from "react";
import { clsx } from "clsx";

interface TooltipProps {
  content: string;
  children: React.ReactNode;
  position?: "top" | "bottom" | "left" | "right";
  className?: string;
}

const Tooltip: React.FC<TooltipProps> = ({ 
  content, 
  children, 
  position = "top", 
  className 
}) => {
  const [isVisible, setIsVisible] = useState(false);

  const positionClasses = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  };

  const arrowClasses = {
    top: "top-full left-1/2 -translate-x-1/2 border-l-transparent border-r-transparent border-b-transparent border-t-popover",
    bottom: "bottom-full left-1/2 -translate-x-1/2 border-l-transparent border-r-transparent border-t-transparent border-b-popover",
    left: "left-full top-1/2 -translate-y-1/2 border-t-transparent border-b-transparent border-r-transparent border-l-popover",
    right: "right-full top-1/2 -translate-y-1/2 border-t-transparent border-b-transparent border-l-transparent border-r-popover",
  };

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div
          className={clsx(
            "absolute z-50 px-2 py-1 text-xs font-medium text-popover-foreground bg-popover",
            "border rounded-md shadow-md max-w-xs whitespace-nowrap",
            positionClasses[position],
            className
          )}
        >
          {content}
          <div
            className={clsx(
              "absolute w-0 h-0 border-4",
              arrowClasses[position]
            )}
          />
        </div>
      )}
    </div>
  );
};

export default Tooltip;

```

---

## frontend/src/components/ui/Dialog.tsx

```tsx
import React, { createContext, useContext, useEffect, useRef } from "react";
import { clsx } from "clsx";
import { X } from "lucide-react";

interface DialogContextType {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const DialogContext = createContext<DialogContextType | undefined>(undefined);

const useDialogContext = () => {
  const context = useContext(DialogContext);
  if (!context) {
    throw new Error("Dialog compound components must be used within Dialog");
  }
  return context;
};

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

const Dialog: React.FC<DialogProps> = ({ open, onOpenChange, children }) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onOpenChange(false);
      }
    };

    if (open) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [open, onOpenChange]);

  return (
    <DialogContext.Provider value={{ open, onOpenChange }}>
      {children}
    </DialogContext.Provider>
  );
};

interface DialogTriggerProps {
  asChild?: boolean;
  children: React.ReactNode;
}

export const DialogTrigger: React.FC<DialogTriggerProps> = ({ asChild, children }) => {
  const { onOpenChange } = useDialogContext();

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<any>, {
      onClick: () => onOpenChange(true),
    });
  }

  return (
    <button onClick={() => onOpenChange(true)}>
      {children}
    </button>
  );
};

interface DialogContentProps {
  children: React.ReactNode;
  className?: string;
}

export const DialogContent: React.FC<DialogContentProps> = ({ children, className }) => {
  const { open, onOpenChange } = useDialogContext();
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !contentRef.current) return;

      const focusableElements = contentRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      
      if (focusableElements.length === 0) return;
      
      const firstElement = focusableElements[0] as HTMLElement;
      const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleTabKey);
    
    const previouslyFocused = document.activeElement as HTMLElement;
    const firstFocusable = contentRef.current?.querySelector<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    firstFocusable?.focus();

    return () => {
      document.removeEventListener('keydown', handleTabKey);
      previouslyFocused?.focus();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-sm"
        onClick={() => onOpenChange(false)}
      />
      
      {/* Content */}
      <div
        ref={contentRef}
        className={clsx(
          "relative z-50 grid w-full max-w-lg gap-4 border bg-background p-6 shadow-lg",
          "sm:rounded-lg animate-in fade-in-0 zoom-in-95",
          className
        )}
      >
        {children}
        <button
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          onClick={() => onOpenChange(false)}
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </button>
      </div>
    </div>
  );
};

interface DialogHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export const DialogHeader: React.FC<DialogHeaderProps> = ({ children, className }) => (
  <div className={clsx("flex flex-col space-y-1.5 text-center sm:text-left", className)}>
    {children}
  </div>
);

interface DialogTitleProps {
  children: React.ReactNode;
  className?: string;
}

export const DialogTitle: React.FC<DialogTitleProps> = ({ children, className }) => (
  <h3 className={clsx("text-lg font-semibold leading-none tracking-tight", className)}>
    {children}
  </h3>
);

interface DialogDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export const DialogDescription: React.FC<DialogDescriptionProps> = ({ children, className }) => (
  <p className={clsx("text-sm text-muted-foreground", className)}>
    {children}
  </p>
);

interface DialogFooterProps {
  children: React.ReactNode;
  className?: string;
}

export const DialogFooter: React.FC<DialogFooterProps> = ({ children, className }) => (
  <div className={clsx("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className)}>
    {children}
  </div>
);

export default Dialog;
```

---

## frontend/src/components/ui/Skeleton.tsx

```tsx
import React from "react";
import { clsx } from "clsx";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx(
          "animate-pulse rounded-md bg-muted",
          className
        )}
        {...props}
      />
    );
  }
);
Skeleton.displayName = "Skeleton";

export default Skeleton;
```

---

## frontend/src/components/ui/LoadingBar.tsx

```tsx
import React from "react";

interface LoadingBarProps {
  isLoading: boolean;
}

const LoadingBar: React.FC<LoadingBarProps> = ({ isLoading }) => {
  if (!isLoading) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-gradient-to-r from-brand-teal via-brand-600 to-brand-teal animate-pulse">
      <div className="h-full bg-brand-teal animate-loading-bar" />
    </div>
  );
};

export default LoadingBar;

```

---

## frontend/src/components/ui/Toast.tsx

```tsx
import React, { useEffect, useState } from "react";

export interface ToastProps {
  id: string;
  type: "success" | "error" | "warning" | "info";
  title?: string;
  message: string;
  duration?: number;
  onClose: (id: string) => void;
}

const Toast: React.FC<ToastProps> = ({
  id,
  type,
  title,
  message,
  duration = 5000,
  onClose,
}) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => onClose(id), 300); // Allow animation to complete
  };

  const getTypeStyles = () => {
    switch (type) {
      case "success":
        return "bg-green-50 border-green-200 text-green-800";
      case "error":
        return "bg-red-50 border-red-200 text-red-800";
      case "warning":
        return "bg-yellow-50 border-yellow-200 text-yellow-800";
      case "info":
        return "bg-blue-50 border-blue-200 text-blue-800";
      default:
        return "bg-gray-50 border-gray-200 text-gray-800";
    }
  };

  const getIcon = () => {
    switch (type) {
      case "success":
        return (
          <svg
            className="h-5 w-5 text-green-400"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
        );
      case "error":
        return (
          <svg
            className="h-5 w-5 text-red-400"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clipRule="evenodd"
            />
          </svg>
        );
      case "warning":
        return (
          <svg
            className="h-5 w-5 text-yellow-400"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
        );
      case "info":
        return (
          <svg
            className="h-5 w-5 text-blue-400"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clipRule="evenodd"
            />
          </svg>
        );
    }
  };

  return (
    <div
      className={`
        transition-all duration-300 transform
        ${isVisible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}
        max-w-sm w-full shadow-lg rounded-lg pointer-events-auto border
        ${getTypeStyles()}
      `}
    >
      <div className="p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0">{getIcon()}</div>
          <div className="ml-3 w-0 flex-1">
            {title && <p className="text-sm font-medium">{title}</p>}
            <p className={`text-sm ${title ? "mt-1" : ""}`}>{message}</p>
          </div>
          <div className="ml-4 flex-shrink-0 flex">
            <button
              className="inline-flex rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              onClick={handleClose}
            >
              <span className="sr-only">Close</span>
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Toast Container Component
export interface ToastContainerProps {
  toasts: ToastProps[];
  onClose: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({
  toasts,
  onClose,
}) => {
  return (
    <div className="fixed top-4 right-4 z-50 space-y-4">
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} onClose={onClose} />
      ))}
    </div>
  );
};

// Hook for managing toasts
export const useToast = () => {
  const [toasts, setToasts] = useState<ToastProps[]>([]);

  const addToast = (toast: Omit<ToastProps, "id" | "onClose">) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newToast: ToastProps = {
      ...toast,
      id,
      onClose: removeToast,
    };
    setToasts((prev) => [...prev, newToast]);
    return id;
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const showSuccess = (message: string, title?: string) => {
    return addToast({ type: "success", message, title });
  };

  const showError = (message: string, title?: string) => {
    return addToast({ type: "error", message, title });
  };

  const showWarning = (message: string, title?: string) => {
    return addToast({ type: "warning", message, title });
  };

  const showInfo = (message: string, title?: string) => {
    return addToast({ type: "info", message, title });
  };

  return {
    toasts,
    addToast,
    removeToast,
    showSuccess,
    showError,
    showWarning,
    showInfo,
  };
};

export default Toast;
export { type ToastProps };

```

---

## frontend/src/pages/Dashboard.tsx

```tsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Card, { CardHeader, CardTitle, CardContent } from "../components/ui/Card";
import Button from "../components/ui/Button";
import StatusCard, { type StatusCardStatus } from "../components/ui/StatusCard";
import { useStore } from "../store/useStore";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const Dashboard: React.FC = () => {
  const { horseProfile, dietInput, addSaltSupplement, addFeed } = useStore();
  const [analysisData, setAnalysisData] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const hasValidProfile = horseProfile.name && horseProfile.weight_kg > 0;
  const hasDietItems =
    dietInput.forages.length > 0 ||
    dietInput.feeds.length > 0 ||
    dietInput.supplements.length > 0;

  const canAnalyze = hasValidProfile && hasDietItems;

  useEffect(() => {
    if (canAnalyze) {
      performQuickAnalysis();
    }
  }, []);

  const performQuickAnalysis = async () => {
    if (!canAnalyze) return;

    try {
      const response = await fetch(`${API_URL}/api/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          horse_profile: {
            ...horseProfile,
            workload_level: horseProfile.activity_level === "maintenance" ? "maintenance" :
                           horseProfile.activity_level === "light_work" ? "light" :
                           horseProfile.activity_level === "moderate_work" ? "moderate" :
                           horseProfile.activity_level === "heavy_work" ? "heavy" :
                           horseProfile.activity_level === "very_heavy_work" ? "very_heavy" :
                           "moderate"
          },
          diet: dietInput,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setAnalysisData(data);
      }
    } catch (error) {
      console.error("Quick analysis error:", error);
    }
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    await performQuickAnalysis();
    setIsAnalyzing(false);
  };

  const handleAddSalt = () => {
    addSaltSupplement();
    setTimeout(() => performQuickAnalysis(), 100);
  };

  const handleAddOil = () => {
    addFeed({
      feed_id: 0,
      amount_kg_per_day: 0.12,
      name: "Vegetable Oil",
    });
    setTimeout(() => performQuickAnalysis(), 100);
  };

  const getStatusCardData = () => {
    if (!analysisData) return [];

    const { requirements, intake } = analysisData;

    const getStatus = (current: number, required: number): StatusCardStatus => {
      if (required === 0) return "ok";
      const percentage = (current / required) * 100;
      if (percentage < 90) return "danger";
      if (percentage > 120) return "warning";
      return "ok";
    };

    const getPercentage = (current: number, required: number): string => {
      if (required === 0) return "0%";
      const percentage = (current / required) * 100;
      return `${percentage.toFixed(0)}%`;
    };

    const energyStatus = getStatus(intake.de_mcal || 0, requirements.de_mcal || 0);
    const proteinStatus = getStatus(intake.crude_protein_g || 0, requirements.crude_protein_g || 0);
    const sodiumStatus = getStatus(intake.sodium_g || 0, requirements.sodium_g || 0);
    const vitEStatus = getStatus(intake.vitamin_e_iu || 0, requirements.vitamin_e_iu || 0);

    const calcium = intake.calcium_g || 0;
    const phosphorus = intake.phosphorus_g || 0;
    const caPRatio = phosphorus > 0 ? calcium / phosphorus : 0;
    const caPStatus: StatusCardStatus =
      caPRatio >= 1.2 && caPRatio <= 2.5 ? "ok" : "warning";

    const starchKg = (intake.starch_g || 0) / 1000;
    const starchLoad = horseProfile.weight_kg > 0
      ? (starchKg / horseProfile.weight_kg) * 100
      : 0;
    const starchStatus: StatusCardStatus = starchLoad <= 0.2 ? "ok" : "danger";

    return [
      {
        title: "Energy (DE)",
        value: `${(intake.de_mcal || 0).toFixed(1)} Mcal`,
        delta: getPercentage(intake.de_mcal || 0, requirements.de_mcal || 0),
        status: energyStatus,
        subtitle: `Target: ${(requirements.de_mcal || 0).toFixed(1)} Mcal`,
        icon: (
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        ),
      },
      {
        title: "Protein/Lysine",
        value: `${(intake.crude_protein_g || 0).toFixed(0)}g`,
        delta: getPercentage(intake.crude_protein_g || 0, requirements.crude_protein_g || 0),
        status: proteinStatus,
        subtitle: `Lysine: ${(intake.lysine_g || 0).toFixed(1)}g`,
        icon: (
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ),
      },
      {
        title: "Electrolytes",
        value: `${(intake.sodium_g || 0).toFixed(1)}g Na`,
        delta: getPercentage(intake.sodium_g || 0, requirements.sodium_g || 0),
        status: sodiumStatus,
        subtitle: `Cl: ${(intake.chloride_g || 0).toFixed(1)}g, K: ${(intake.potassium_g || 0).toFixed(1)}g`,
        icon: (
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        ),
      },
      {
        title: "Vitamin E",
        value: `${(intake.vitamin_e_iu || 0).toFixed(0)} IU`,
        delta: getPercentage(intake.vitamin_e_iu || 0, requirements.vitamin_e_iu || 0),
        status: vitEStatus,
        subtitle: `Target: ${(requirements.vitamin_e_iu || 0).toFixed(0)} IU`,
        icon: (
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
        ),
      },
      {
        title: "Ca:P Ratio",
        value: caPRatio > 0 ? `${caPRatio.toFixed(2)}:1` : "N/A",
        delta: "",
        status: caPStatus,
        subtitle: "Target: 1.2-2.5:1",
        icon: (
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        ),
      },
      {
        title: "Starch Load",
        value: `${starchLoad.toFixed(2)}%`,
        delta: "",
        status: starchStatus,
        subtitle: "Target: ≤0.2% BW",
        icon: (
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ),
      },
    ];
  };

  const SparkleIcon = () => (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );

  if (!canAnalyze) {
    return (
      <div className="container py-8 space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Welcome to EquiFuel Pro
          </h1>
          <p className="text-xl text-slate-600 mb-8">
            Professional equine sports nutrition management platform
          </p>
        </div>

        <Card className="border-2 border-dashed border-slate-300 bg-slate-50">
          <CardContent className="py-16">
            <div className="text-center max-w-2xl mx-auto">
              <div className="w-24 h-24 mx-auto mb-6 bg-brand-50 rounded-full flex items-center justify-center">
                <svg className="h-12 w-12 text-brand-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                Get Started with Your First Analysis
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Create a horse profile and build a diet plan to see comprehensive nutritional analysis with professional insights.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <Link to="/diet">
                  <Button size="lg" icon={<SparkleIcon />}>
                    Build Your First Diet
                  </Button>
                </Link>
                <Link to="/library">
                  <Button variant="secondary" size="lg">
                    Browse Feed Library
                  </Button>
                </Link>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 text-left">
                <div>
                  <div className="w-10 h-10 bg-brand-teal text-white rounded-lg flex items-center justify-center font-bold text-lg mb-3">
                    1
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">Create Profile</h3>
                  <p className="text-sm text-slate-600">Enter horse details: weight, age, discipline, and activity level</p>
                </div>
                <div>
                  <div className="w-10 h-10 bg-brand-teal text-white rounded-lg flex items-center justify-center font-bold text-lg mb-3">
                    2
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">Build Diet</h3>
                  <p className="text-sm text-slate-600">Select forages, feeds, and supplements from our comprehensive database</p>
                </div>
                <div>
                  <div className="w-10 h-10 bg-brand-teal text-white rounded-lg flex items-center justify-center font-bold text-lg mb-3">
                    3
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">Get Insights</h3>
                  <p className="text-sm text-slate-600">Receive detailed analysis, safety recommendations, and performance tips</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-amber-50 border-amber-200">
          <CardContent className="py-4">
            <div className="flex items-start">
              <svg className="h-5 w-5 text-amber-500 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <div>
                <h4 className="font-medium text-amber-800 mb-1">Professional Guidance Required</h4>
                <p className="text-sm text-amber-700">
                  This tool provides nutritional analysis for informational purposes only. 
                  Always consult with a qualified equine nutritionist or veterinarian before 
                  making significant changes to your horse's diet.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const statusCards = getStatusCardData();

  return (
    <div className="container py-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            Dashboard
          </h1>
          <p className="text-lg text-slate-600">
            Nutrition overview for {horseProfile.name}
          </p>
        </div>
        <Link to="/results">
          <Button variant="secondary">
            View Full Analysis
          </Button>
        </Link>
      </div>

      {analysisData && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {statusCards.map((card, index) => (
              <StatusCard
                key={index}
                title={card.title}
                value={card.value}
                delta={card.delta}
                status={card.status}
                icon={card.icon}
                subtitle={card.subtitle}
              />
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={handleAddSalt}
                  variant="secondary"
                  icon={
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  }
                >
                  Add 28g Salt
                </Button>
                <Button
                  onClick={handleAddOil}
                  variant="secondary"
                  icon={
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  }
                >
                  +120ml Oil
                </Button>
                <Button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  icon={
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  }
                >
                  {isAnalyzing ? "Analyzing..." : "Re-Analyze"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {!analysisData && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="py-8 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-brand-teal border-t-transparent mx-auto mb-4"></div>
            <p className="text-slate-600">Analyzing nutrition data...</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Dashboard;

```

---

## frontend/src/pages/DietBuilder.tsx

```tsx
import React from "react";
import { Link } from "react-router-dom";
import HorseProfile from "../components/HorseProfile";
import {
  ForageTable,
  FeedTable,
  SupplementTable,
} from "../components/DietTables";
import LiveTotals from "../components/LiveTotals";
import ScheduleEditor from "../components/ScheduleEditor";
import Button from "../components/ui/Button";
import Card, { CardContent } from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import { useStore } from "../store/useStore";

const DietBuilder: React.FC = () => {
  const { horseProfile, dietInput } = useStore();

  // Check if we have enough data for analysis
  const hasValidProfile = horseProfile.name && horseProfile.weight_kg > 0;
  const hasDietItems =
    dietInput.forages.length > 0 ||
    dietInput.feeds.length > 0 ||
    dietInput.supplements.length > 0;

  const canAnalyze = hasValidProfile && hasDietItems;

  const completedSteps = [
    hasValidProfile && "Profile Complete",
    dietInput.forages.length > 0 && "Forages Added",
    dietInput.feeds.length > 0 && "Feeds Added", 
    dietInput.supplements.length > 0 && "Supplements Added"
  ].filter(Boolean);

  const AnalyzeIcon = () => (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  );

  return (
    <div className="container py-8">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Diet Builder</h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Create comprehensive feeding plans for sport horses with real-time nutritional analysis
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="mb-8">
        <Card className="bg-slate-50">
          <CardContent className="py-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium text-slate-900">Diet Building Progress</h3>
              <div className="flex space-x-2">
                {completedSteps.map((step, index) => (
                  <Badge key={index} variant="success" className="text-xs">
                    {step}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex items-center space-x-4 text-sm text-slate-600">
              <div className="flex items-center">
                <div className={`w-3 h-3 rounded-full mr-2 ${hasValidProfile ? 'bg-green-500' : 'bg-slate-300'}`}></div>
                Horse Profile
              </div>
              <div className="flex items-center">
                <div className={`w-3 h-3 rounded-full mr-2 ${hasDietItems ? 'bg-green-500' : 'bg-slate-300'}`}></div>
                Diet Items
              </div>
              <div className="flex items-center">
                <div className={`w-3 h-3 rounded-full mr-2 ${canAnalyze ? 'bg-green-500' : 'bg-slate-300'}`}></div>
                Ready for Analysis
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main content - 3 columns */}
        <div className="lg:col-span-3 space-y-8">
          {/* Horse Profile Section */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-sm mr-3">
                1
              </div>
              <h2 className="text-2xl font-semibold text-slate-900">Horse Profile</h2>
              {hasValidProfile && (
                <Badge variant="success" className="ml-3">Complete</Badge>
              )}
            </div>
            <HorseProfile />
          </div>

          {/* Forage Section */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-sm mr-3">
                2
              </div>
              <h2 className="text-2xl font-semibold text-slate-900">Forages</h2>
              {dietInput.forages.length > 0 && (
                <Badge variant="success" className="ml-3">
                  {dietInput.forages.length} items
                </Badge>
              )}
            </div>
            <ForageTable />
          </div>

          {/* Feed Section */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-sm mr-3">
                3
              </div>
              <h2 className="text-2xl font-semibold text-slate-900">Concentrates & Feeds</h2>
              {dietInput.feeds.length > 0 && (
                <Badge variant="success" className="ml-3">
                  {dietInput.feeds.length} items
                </Badge>
              )}
            </div>
            <FeedTable />
          </div>

          {/* Supplement Section */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-sm mr-3">
                4
              </div>
              <h2 className="text-2xl font-semibold text-slate-900">Supplements</h2>
              {dietInput.supplements.length > 0 && (
                <Badge variant="success" className="ml-3">
                  {dietInput.supplements.length} items
                </Badge>
              )}
            </div>
            <SupplementTable />
          </div>

          {/* Schedule Section */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-sm mr-3">
                5
              </div>
              <h2 className="text-2xl font-semibold text-slate-900">Feeding & Exercise Schedule</h2>
              <Badge variant="info" className="ml-3">Optional</Badge>
            </div>
            <ScheduleEditor />
          </div>

          {/* Status Messages */}
          {!hasValidProfile && (
            <Card className="bg-amber-50 border-amber-200">
              <CardContent className="py-4">
                <div className="flex items-start">
                  <svg className="h-5 w-5 text-amber-500 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="font-medium text-amber-800 mb-1">Profile Required</h4>
                    <p className="text-sm text-amber-700">
                      Please enter a horse name and body weight to get started with diet analysis.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {hasValidProfile && !hasDietItems && (
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="py-4">
                <div className="flex items-start">
                  <svg className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="font-medium text-blue-800 mb-1">Add Diet Items</h4>
                    <p className="text-sm text-blue-700">
                      Add at least one forage, feed, or supplement to start building the diet.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar - 1 column */}
        <div className="lg:col-span-1">
          <div className="sticky top-8">
            <LiveTotals />
          </div>
        </div>
      </div>

      {/* Analyze Button - Sticky Bottom */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 shadow-lg lg:hidden">
        <Link to="/results">
          <Button 
            size="lg" 
            disabled={!canAnalyze} 
            className="w-full"
            leftIcon={<AnalyzeIcon />}
          >
            {canAnalyze
              ? "Analyze Nutrition"
              : "Complete Profile & Diet to Analyze"}
          </Button>
        </Link>
      </div>

      {/* Desktop Analyze Section */}
      <div className="hidden lg:block mt-12">
        <Card className="bg-gradient-to-r from-brand-50 to-slate-50">
          <CardContent className="py-8 text-center">
            <h3 className="text-2xl font-semibold text-slate-900 mb-4">
              Ready for Analysis?
            </h3>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              Your diet plan is {canAnalyze ? 'ready' : 'almost ready'} for comprehensive nutritional analysis. 
              Get detailed insights and professional recommendations.
            </p>
            <Link to="/results">
              <Button 
                size="lg" 
                disabled={!canAnalyze} 
                className="px-8"
                leftIcon={<AnalyzeIcon />}
              >
                {canAnalyze
                  ? "Analyze Nutrition"
                  : "Complete Profile & Diet First"}
              </Button>
            </Link>
            {canAnalyze && (
              <p className="text-sm text-slate-500 mt-3">
                Analysis includes nutritional adequacy, safety recommendations, and performance insights
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DietBuilder;
```

---

## frontend/src/pages/Results.tsx

```tsx
import React, { useState, useEffect } from "react";
import { useStore } from "../store/useStore";
import { Link } from "react-router-dom";
import Card, {
  CardHeader,
  CardTitle,
  CardContent,
} from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import NutrientBar from "../components/NutrientBar";
import SaltCard from "../components/SaltCard";
import WhatIfPanel from "../components/WhatIfPanel";
import TimingCard from "../components/TimingCard";
import { useToastContext } from "../contexts/ToastContext";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

interface AnalysisResponse {
  requirements: any;
  intake: {
    flagged_supplements?: string[];
    [key: string]: any;
  };
  gaps_excesses: Array<{
    nutrient: string;
    status: string;
    percent_of_requirement?: number;
    delta: number;
  }>;
  recommendations: Array<{
    title: string;
    why: string;
    how_to_apply: string;
    risk_notes?: string;
    discipline_tag?: string;
  }>;
  education_snippets: Array<{
    nutrient: string;
    snippet: string;
  }>;
}

const Results: React.FC = () => {
  const { horseProfile, dietInput, schedule, overrides, isLoading, setIsLoading, error, setError, addSaltSupplement } = useStore();
  const { showError } = useToastContext();
  const [analysisData, setAnalysisData] = useState<AnalysisResponse | null>(
    null,
  );
  const [expandedRecommendations, setExpandedRecommendations] = useState<
    Set<number>
  >(new Set());
  const [isAddingSalt, setIsAddingSalt] = useState(false);
  const [shareLink, setShareLink] = useState<string>("");
  const [isCreatingShare, setIsCreatingShare] = useState(false);
  const [showPrintView, setShowPrintView] = useState(false);
  const [feedSheetData, setFeedSheetData] = useState<any>(null);

  // Check if we have enough data for analysis
  const hasValidProfile = horseProfile.name && horseProfile.weight_kg > 0;
  const hasDietItems =
    dietInput.forages.length > 0 ||
    dietInput.feeds.length > 0 ||
    dietInput.supplements.length > 0;

  const canAnalyze = hasValidProfile && hasDietItems;

  // Check if there are any safety (UL) warnings
  const hasSafetyWarnings = analysisData?.recommendations?.some(rec => 
    rec.title.includes("Over safe upper limit")
  ) || false;

  // Check if there are any competition risk warnings
  const hasCompetitionRisk = analysisData?.recommendations?.some(rec => 
    rec.title.includes("Competition Risk")
  ) || false;

  useEffect(() => {
    if (canAnalyze) {
      performAnalysis();
    }
  }, [canAnalyze]);

  const performAnalysis = async () => {
    if (!canAnalyze) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/api/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          horse_profile: {
            ...horseProfile,
            // Map frontend activity_level to backend workload_level
            workload_level: horseProfile.activity_level === "maintenance" ? "maintenance" :
                           horseProfile.activity_level === "light_work" ? "light" :
                           horseProfile.activity_level === "moderate_work" ? "moderate" :
                           horseProfile.activity_level === "heavy_work" ? "heavy" :
                           horseProfile.activity_level === "very_heavy_work" ? "very_heavy" :
                           "moderate" // fallback
          },
          diet: dietInput,
          schedule: schedule.meals.length > 0 ? schedule : undefined,
          overrides: Object.keys(overrides).length > 0 ? overrides : undefined,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setAnalysisData(data);
      } else {
        const errorData = await response.json();
        const errorMsg = errorData.detail || "Analysis failed";
        setError(errorMsg);
        showError(errorMsg, "Analysis Error");
      }
    } catch (error) {
      console.error("Analysis error:", error);
      const errorMsg = "Unable to connect to analysis service";
      setError(errorMsg);
      showError(errorMsg, "Connection Error");
    } finally {
      setIsLoading(false);
    }
  };

  const toggleRecommendation = (index: number) => {
    const newExpanded = new Set(expandedRecommendations);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedRecommendations(newExpanded);
  };

  const handleAddSalt = async () => {
    setIsAddingSalt(true);
    
    try {
      // Add salt supplement to store
      addSaltSupplement();
      
      // Re-analyze with the updated diet
      await performAnalysis();
    } catch (error) {
      console.error("Error adding salt:", error);
    } finally {
      setIsAddingSalt(false);
    }
  };

  const handleExportPDF = async () => {
    if (!analysisData || !horseProfile || !dietInput) {
      showError("No analysis data available for export", "Export Error");
      return;
    }

    try {
      setIsLoading(true);
      
      const response = await fetch(`${API_URL}/api/plan/pdf`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          analyze_response: analysisData,
          horse_profile: {
            ...horseProfile,
            // Map frontend activity_level to backend workload_level for PDF consistency
            workload_level: horseProfile.activity_level === "maintenance" ? "maintenance" :
                           horseProfile.activity_level === "light_work" ? "light" :
                           horseProfile.activity_level === "moderate_work" ? "moderate" :
                           horseProfile.activity_level === "heavy_work" ? "heavy" :
                           horseProfile.activity_level === "very_heavy_work" ? "very_heavy" :
                           "moderate" // fallback
          },
          diet_input: dietInput,
        }),
      });

      if (response.ok) {
        const htmlContent = await response.text();
        
        // Create a new window with the HTML content
        const printWindow = window.open('', '_blank');
        if (printWindow) {
          printWindow.document.write(htmlContent);
          printWindow.document.close();
          
          // Wait for the content to load then trigger print dialog
          printWindow.onload = () => {
            setTimeout(() => {
              printWindow.print();
            }, 500);
          };
        } else {
          showError("Popup blocked. Please allow popups for PDF export.", "Export Error");
        }
      } else {
        showError("Failed to generate nutrition plan", "Export Error");
      }
    } catch (error) {
      console.error("Export error:", error);
      showError("Unable to export nutrition plan", "Export Error");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePrintFeedSheet = async () => {
    if (!horseProfile.name) return;

    try {
      // For now, use horse ID = 1 as a placeholder since we don't have horse management yet
      const response = await fetch(`${API_URL}/api/feedsheet?horse_id=1`);
      
      if (response.ok) {
        const data = await response.json();
        setFeedSheetData(data);
        setShowPrintView(true);
      } else {
        throw new Error("Failed to generate feed sheet");
      }
    } catch (error) {
      showError(`Failed to generate feed sheet: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleCreateShareLink = async () => {
    if (!horseProfile.name) return;

    setIsCreatingShare(true);
    try {
      // For now, use horse ID = 1 as a placeholder since we don't have horse management yet
      const response = await fetch(`${API_URL}/api/share`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          horse_id: 1
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const fullUrl = `${window.location.origin}${data.share_url}`;
        setShareLink(fullUrl);
        
        // Copy to clipboard
        await navigator.clipboard.writeText(fullUrl);
        alert("Share link copied to clipboard!");
      } else {
        throw new Error("Failed to create share link");
      }
    } catch (error) {
      showError(`Failed to create share link: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsCreatingShare(false);
    }
  };

  const getRecommendationIcon = (title: string) => {
    const lowerTitle = title.toLowerCase();
    
    if (lowerTitle.includes("timing") || lowerTitle.includes("meal") || lowerTitle.includes("work")) {
      // Clock icon for timing recommendations
      return (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    } else if (lowerTitle.includes("energy") || lowerTitle.includes("starch")) {
      // Energy icon
      return (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      );
    } else if (lowerTitle.includes("salt") || lowerTitle.includes("electrolyte")) {
      // Water/salt icon
      return (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      );
    } else {
      // Default nutrition icon
      return (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    }
  };

  const getRecommendationVariant = (title: string): "default" | "secondary" | "destructive" | "outline" | "success" | "warning" | "info" => {
    const lowerTitle = title.toLowerCase();
    
    if (lowerTitle.includes("timing") || (lowerTitle.includes("grain") && lowerTitle.includes("work"))) {
      return "warning";
    } else if (lowerTitle.includes("starch") || lowerTitle.includes("reduce")) {
      return "destructive";
    } else if (lowerTitle.includes("increase") || lowerTitle.includes("add")) {
      return "info";
    } else {
      return "success";
    }
  };

  const getKeyNutrients = () => {
    if (!analysisData) return [];

    const { requirements, intake } = analysisData;

    return [
      {
        name: "Energy (DE)",
        current: intake.de_mcal || 0,
        required: requirements.de_mcal || 0,
        unit: "Mcal",
      },
      {
        name: "Crude Protein",
        current: intake.crude_protein_g || 0,
        required: requirements.crude_protein_g || 0,
        unit: "g",
      },
      {
        name: "Lysine",
        current: intake.lysine_g || 0,
        required: requirements.lysine_g || 0,
        unit: "g",
      },
      {
        name: "Sodium",
        current: intake.sodium_g || 0,
        required: requirements.sodium_g || 0,
        unit: "g",
      },
      {
        name: "Chloride",
        current: intake.chloride_g || 0,
        required: requirements.chloride_g || 0,
        unit: "g",
      },
      {
        name: "Potassium",
        current: intake.potassium_g || 0,
        required: requirements.potassium_g || 0,
        unit: "g",
      },
      {
        name: "Vitamin E",
        current: intake.vitamin_e_iu || 0,
        required: requirements.vitamin_e_iu || 0,
        unit: "IU",
      },
    ].map((nutrient) => {
      const percentage =
        nutrient.required > 0
          ? (nutrient.current / nutrient.required) * 100
          : 0;
      let status: "adequate" | "deficit" | "excess" = "adequate";

      if (percentage < 90) status = "deficit";
      else if (percentage > 120) status = "excess";

      return { ...nutrient, percentage, status };
    });
  };

  const getSpecialRatios = () => {
    if (!analysisData) return null;

    const { intake } = analysisData;
    const calcium = intake.calcium_g || 0;
    const phosphorus = intake.phosphorus_g || 0;
    const starchKg = (intake.starch_g || 0) / 1000;

    const caPRatio = phosphorus > 0 ? calcium / phosphorus : null;
    const starchLoad =
      horseProfile.weight_kg > 0
        ? (starchKg / horseProfile.weight_kg) * 100
        : 0;

    return {
      caPRatio,
      starchLoad,
      caPStatus:
        caPRatio && caPRatio >= 1.2 && caPRatio <= 2.5 ? "good" : "poor",
      starchStatus: starchLoad <= 0.2 ? "good" : "poor",
    };
  };

  if (!canAnalyze) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Analysis Results</h1>
          <p className="mt-2 text-lg text-gray-600">
            Complete your horse profile and diet to see detailed analysis
          </p>
        </div>

        <Card>
          <CardContent>
            <div className="text-center py-12">
              <svg
                className="mx-auto h-12 w-12 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">
                No Analysis Data
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                {!hasValidProfile
                  ? "Complete your horse profile to get started"
                  : "Add forages, feeds, or supplements to analyze the diet"}
              </p>
              <div className="mt-6">
                <Link to="/diet">
                  <Button>Go to Diet Builder</Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Analysis Results</h1>
        <p className="mt-2 text-lg text-gray-600">
          Detailed nutrition analysis for {horseProfile.name}
        </p>
      </div>

      {isLoading && (
        <Card>
          <CardContent>
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-600 border-t-transparent mr-4"></div>
              <span className="text-gray-600">Analyzing nutrition...</span>
            </div>
          </CardContent>
        </Card>
      )}

      {error && (
        <Card>
          <CardContent>
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg
                    className="h-5 w-5 text-red-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">
                    Analysis Error
                  </h3>
                  <p className="mt-1 text-sm text-red-700">{error}</p>
                  <div className="mt-3">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={performAnalysis}
                    >
                      Try Again
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Safety Alert Banner */}
      {hasSafetyWarnings && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">
                ⚠️ SAFETY ALERT - Upper Limit Exceeded
              </h3>
              <p className="text-sm text-red-700 mt-1">
                This diet contains potentially toxic levels of vitamins or minerals. 
                Review recommendations below and consult your veterinarian.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Competition Risk Banner */}
      {hasCompetitionRisk && (
        <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Badge variant="warning" className="flex items-center">
                <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 15.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                Competition Risk
              </Badge>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">
                Competition Restrictions
              </h3>
              <p className="mt-1 text-sm text-yellow-700">
                Some supplements may be restricted in competition. Check FEI/USEF rules before competing.
              </p>
            </div>
          </div>
        </div>
      )}

      {analysisData && (
        <div className="space-y-8">
          {/* Salt & Electrolytes Card */}
          <SaltCard 
            recommendations={analysisData.recommendations}
            onAddSalt={handleAddSalt}
            isAnalyzing={isAddingSalt}
          />

          {/* Timing Card - Show if schedule is configured */}
          {(schedule.meals.length > 0 || schedule.work_blocks.length > 0) && (
            <TimingCard schedule={schedule} />
          )}

          {/* Nutrient Bars */}
          <Card>
            <CardHeader>
              <CardTitle>Nutritional Adequacy</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {getKeyNutrients().map((nutrient) => (
                  <NutrientBar
                    key={nutrient.name}
                    name={nutrient.name}
                    current={nutrient.current}
                    required={nutrient.required}
                    unit={nutrient.unit}
                    status={nutrient.status}
                    percentage={nutrient.percentage}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Special Ratios */}
          {(() => {
            const ratios = getSpecialRatios();
            return (
              ratios && (
                <Card>
                  <CardHeader>
                    <CardTitle>Special Considerations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-gray-700">
                            Calcium:Phosphorus Ratio
                          </span>
                          <Badge
                            variant={
                              ratios.caPStatus === "good" ? "success" : "warning"
                            }
                          >
                            {ratios.caPStatus === "good" ? "Optimal" : "Review"}
                          </Badge>
                        </div>
                        <p className="text-lg font-semibold text-gray-900 mt-1">
                          {ratios.caPRatio
                            ? `${ratios.caPRatio.toFixed(2)}:1`
                            : "Unknown"}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Target: 1.2-2.5:1
                        </p>
                      </div>

                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-gray-700">
                            Starch Load
                          </span>
                          <Badge
                            variant={
                              ratios.starchStatus === "good"
                                ? "success"
                                : "destructive"
                            }
                          >
                            {ratios.starchStatus === "good" ? "Safe" : "High"}
                          </Badge>
                        </div>
                        <p className="text-lg font-semibold text-gray-900 mt-1">
                          {ratios.starchLoad.toFixed(2)}% BW
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Target: ≤ 0.2% body weight
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            );
          })()}

          {/* Recommendations */}
          {analysisData.recommendations &&
            analysisData.recommendations.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Recommendations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analysisData.recommendations.map((rec, index) => (
                      <div
                        key={index}
                        className="border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                      >
                        <div
                          className="p-4 cursor-pointer hover:bg-gray-50"
                          onClick={() => toggleRecommendation(index)}
                        >
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <div className="flex items-center text-gray-600">
                                  {getRecommendationIcon(rec.title)}
                                </div>
                                <Badge variant={getRecommendationVariant(rec.title)}>
                                  {rec.title.includes("timing") ? "Timing Alert" : "Nutrition"}
                                </Badge>
                                {rec.discipline_tag && (
                                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                    {rec.discipline_tag}
                                  </span>
                                )}
                              </div>
                              <h4 className="font-medium text-gray-900 mb-1">
                                {rec.title}
                              </h4>
                              <p className="text-sm text-gray-600">
                                {rec.why}
                              </p>
                            </div>
                            <svg
                              className={`h-5 w-5 text-gray-400 transform transition-transform ${
                                expandedRecommendations.has(index)
                                  ? "rotate-180"
                                  : ""
                              }`}
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 9l-7 7-7-7"
                              />
                            </svg>
                          </div>
                        </div>

                        {expandedRecommendations.has(index) && (
                          <div className="px-4 pb-4 border-t border-gray-100">
                            <div className="mt-3">
                              <h4 className="text-sm font-medium text-gray-900 mb-1">
                                How to Apply:
                              </h4>
                              <p className="text-sm text-gray-600">
                                {rec.how_to_apply}
                              </p>
                            </div>
                            {rec.risk_notes && (
                              <div className="mt-3">
                                <h4 className="text-sm font-medium text-gray-900 mb-1">
                                  Risk Notes:
                                </h4>
                                <p className="text-sm text-amber-700 bg-amber-50 p-2 rounded">
                                  {rec.risk_notes}
                                </p>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

          {/* Education Snippets */}
          {analysisData.education_snippets &&
            analysisData.education_snippets.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Educational Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analysisData.education_snippets.map((snippet, index) => (
                      <div
                        key={index}
                        className="bg-blue-50 border border-blue-200 rounded-lg p-4"
                      >
                        <h4 className="text-sm font-medium text-blue-900 mb-2">
                          {snippet.nutrient}
                        </h4>
                        <p className="text-sm text-blue-800">
                          {snippet.snippet}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

          {/* What-If Panel */}
          <WhatIfPanel 
            currentIntake={{
              de_mcal_per_day: analysisData.intake.de_mcal_per_day || 0,
              cp_g_per_day: analysisData.intake.cp_g_per_day || 0,
              lysine_g_per_day: analysisData.intake.lysine_g_per_day || 0,
              na_g_per_day: analysisData.intake.na_g_per_day || 0,
              cl_g_per_day: analysisData.intake.cl_g_per_day || 0,
              vit_e_iu_per_day: analysisData.intake.vit_e_iu_per_day || 0,
            }}
            currentGaps={analysisData.gaps_excesses || []}
          />

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4 flex-wrap">
            <Link to="/diet">
              <Button variant="secondary">Modify Diet</Button>
            </Link>
            <Button onClick={performAnalysis}>Re-analyze</Button>
            <Button 
              variant="primary" 
              onClick={handleExportPDF}
              disabled={isLoading || !analysisData}
              className="inline-flex items-center"
            >
              <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Export PDF
            </Button>
            <Button 
              variant="secondary" 
              onClick={handlePrintFeedSheet}
              disabled={isLoading || !analysisData}
              className="inline-flex items-center"
            >
              <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Print Feed Sheet
            </Button>
            <Button 
              variant="secondary" 
              onClick={handleCreateShareLink}
              disabled={isLoading || !analysisData || isCreatingShare}
              className="inline-flex items-center"
            >
              <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
              </svg>
              {isCreatingShare ? "Creating..." : "Create Share Link"}
            </Button>
          </div>
        </div>
      )}

      {/* Printable Feed Sheet Modal */}
      {showPrintView && feedSheetData && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-4xl shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">Feed Sheet - {feedSheetData.horse_name}</h3>
                <div className="space-x-2">
                  <Button 
                    variant="primary" 
                    onClick={() => window.print()}
                    className="inline-flex items-center"
                  >
                    <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                    </svg>
                    Print
                  </Button>
                  <Button 
                    variant="secondary" 
                    onClick={() => setShowPrintView(false)}
                  >
                    Close
                  </Button>
                </div>
              </div>
              
              <div className="print:block">
                <div className="text-center mb-6">
                  <h1 className="text-2xl font-bold text-gray-900">Daily Feed Sheet</h1>
                  <p className="text-lg text-gray-600">{feedSheetData.horse_name}</p>
                  <p className="text-sm text-gray-500">Created: {feedSheetData.created_date}</p>
                </div>

                {/* Feed Schedule Table */}
                <div className="mb-6">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="border border-gray-300 px-4 py-2 text-left">Meal</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Item</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Amount</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Scoops</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {feedSheetData.items.map((item: any, index: number) => (
                        <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                          <td className="border border-gray-300 px-4 py-2 font-medium">{item.meal}</td>
                          <td className="border border-gray-300 px-4 py-2">{item.name}</td>
                          <td className="border border-gray-300 px-4 py-2">
                            {item.amount_grams ? `${item.amount_grams.toFixed(0)}g` : 
                             item.amount_ml ? `${item.amount_ml.toFixed(0)}ml` : ""}
                          </td>
                          <td className="border border-gray-300 px-4 py-2">{item.scoops}</td>
                          <td className="border border-gray-300 px-4 py-2 text-sm">{item.notes || ""}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Scoop Constants Reference */}
                <div className="mb-6 p-4 bg-gray-50 rounded">
                  <h3 className="font-medium text-gray-900 mb-2">Scoop Reference:</h3>
                  <div className="text-sm text-gray-700 space-y-1">
                    {Object.entries(feedSheetData.scoop_constants).map(([key, value]) => (
                      <div key={key}>• <strong>{key}:</strong> {value}</div>
                    ))}
                  </div>
                </div>

                <div className="text-xs text-gray-500 text-center">
                  EquiFuel Pro - Professional Equine Sports Nutrition Management
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Results;

```

---

## frontend/src/pages/Library.tsx

```tsx
import React, { useState, useEffect } from "react";
import Card, {
  CardHeader,
  CardTitle,
  CardContent,
} from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Table, {
  TableHeader,
  TableBody,
  TableRow,
  TableHeaderCell,
  TableCell,
} from "../components/ui/Table";
import { useToastContext } from "../contexts/ToastContext";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

interface LibraryItem {
  id: number;
  name: string;
  category?: string;
  manufacturer?: string;
  dry_matter_percent?: number;
  de_mcal_per_kg?: number;
  crude_protein_percent?: number;
  serving_size_g?: number;
  created_at?: string;
}

type LibraryType = "forages" | "feeds" | "supplements";

const Library: React.FC = () => {
  const { showError, showSuccess } = useToastContext();
  const [activeTab, setActiveTab] = useState<LibraryType>("forages");
  const [items, setItems] = useState<LibraryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState<Partial<LibraryItem>>({});
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchItems();
  }, [activeTab]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchItems();
    }, 300); // Debounce search

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const url = searchTerm
        ? `${API_URL}/api/library/${activeTab}?search=${encodeURIComponent(searchTerm)}`
        : `${API_URL}/api/library/${activeTab}`;

      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
        setItems(data.items || []);
      } else {
        console.error("Error fetching items:", response.status);
      }
    } catch (error) {
      console.error("Error fetching items:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddItem = async () => {
    if (!newItem.name) {
      setError("Name is required");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/library/${activeTab}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newItem),
      });

      if (response.ok) {
        setNewItem({});
        setShowAddForm(false);
        setError(null);
        showSuccess(
          `${getTabLabel(activeTab).slice(0, -1)} added successfully`,
        );
        fetchItems(); // Refresh list
      } else {
        const errorData = await response.json();
        const errorMsg = errorData.detail || "Failed to add item";
        setError(errorMsg);
        showError(errorMsg, "Add Item Failed");
      }
    } catch (error) {
      const errorMsg = "Unable to connect to server";
      setError(errorMsg);
      showError(errorMsg, "Connection Error");
    }
  };

  const resetForm = () => {
    setNewItem({});
    setShowAddForm(false);
    setError(null);
  };

  const getTabLabel = (type: LibraryType) => {
    switch (type) {
      case "forages":
        return "Forages";
      case "feeds":
        return "Feeds";
      case "supplements":
        return "Supplements";
    }
  };

  const renderTableHeaders = () => {
    switch (activeTab) {
      case "forages":
        return (
          <TableRow>
            <TableHeaderCell>Name</TableHeaderCell>
            <TableHeaderCell>Category</TableHeaderCell>
            <TableHeaderCell>DM%</TableHeaderCell>
            <TableHeaderCell>DE (Mcal/kg)</TableHeaderCell>
            <TableHeaderCell>CP%</TableHeaderCell>
          </TableRow>
        );
      case "feeds":
        return (
          <TableRow>
            <TableHeaderCell>Name</TableHeaderCell>
            <TableHeaderCell>Manufacturer</TableHeaderCell>
            <TableHeaderCell>Category</TableHeaderCell>
            <TableHeaderCell>DM%</TableHeaderCell>
            <TableHeaderCell>DE (Mcal/kg)</TableHeaderCell>
          </TableRow>
        );
      case "supplements":
        return (
          <TableRow>
            <TableHeaderCell>Name</TableHeaderCell>
            <TableHeaderCell>Category</TableHeaderCell>
            <TableHeaderCell>Serving Size (g)</TableHeaderCell>
            <TableHeaderCell>Added</TableHeaderCell>
          </TableRow>
        );
    }
  };

  const renderTableRow = (item: LibraryItem) => {
    switch (activeTab) {
      case "forages":
        return (
          <TableRow key={item.id}>
            <TableCell className="font-medium">{item.name}</TableCell>
            <TableCell>{item.category || "-"}</TableCell>
            <TableCell>
              {item.dry_matter_percent ? `${item.dry_matter_percent}%` : "-"}
            </TableCell>
            <TableCell>
              {item.de_mcal_per_kg ? item.de_mcal_per_kg.toFixed(1) : "-"}
            </TableCell>
            <TableCell>
              {item.crude_protein_percent
                ? `${item.crude_protein_percent}%`
                : "-"}
            </TableCell>
          </TableRow>
        );
      case "feeds":
        return (
          <TableRow key={item.id}>
            <TableCell className="font-medium">{item.name}</TableCell>
            <TableCell>{item.manufacturer || "-"}</TableCell>
            <TableCell>{item.category || "-"}</TableCell>
            <TableCell>
              {item.dry_matter_percent ? `${item.dry_matter_percent}%` : "-"}
            </TableCell>
            <TableCell>
              {item.de_mcal_per_kg ? item.de_mcal_per_kg.toFixed(1) : "-"}
            </TableCell>
          </TableRow>
        );
      case "supplements":
        return (
          <TableRow key={item.id}>
            <TableCell className="font-medium">{item.name}</TableCell>
            <TableCell>{item.category || "-"}</TableCell>
            <TableCell>
              {item.serving_size_g ? `${item.serving_size_g}g` : "-"}
            </TableCell>
            <TableCell>
              {item.created_at
                ? new Date(item.created_at).toLocaleDateString()
                : "-"}
            </TableCell>
          </TableRow>
        );
    }
  };

  const renderAddForm = () => {
    switch (activeTab) {
      case "forages":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Name *"
              value={newItem.name || ""}
              onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
              placeholder="e.g., Timothy Hay"
            />
            <Input
              label="Category"
              value={newItem.category || ""}
              onChange={(e) =>
                setNewItem({ ...newItem, category: e.target.value })
              }
              placeholder="e.g., hay, pasture"
            />
            <Input
              label="Dry Matter %"
              type="number"
              step="0.1"
              value={newItem.dry_matter_percent || ""}
              onChange={(e) =>
                setNewItem({
                  ...newItem,
                  dry_matter_percent: parseFloat(e.target.value) || undefined,
                })
              }
            />
            <Input
              label="DE (Mcal/kg)"
              type="number"
              step="0.1"
              value={newItem.de_mcal_per_kg || ""}
              onChange={(e) =>
                setNewItem({
                  ...newItem,
                  de_mcal_per_kg: parseFloat(e.target.value) || undefined,
                })
              }
            />
            <Input
              label="Crude Protein %"
              type="number"
              step="0.1"
              value={newItem.crude_protein_percent || ""}
              onChange={(e) =>
                setNewItem({
                  ...newItem,
                  crude_protein_percent:
                    parseFloat(e.target.value) || undefined,
                })
              }
            />
          </div>
        );
      case "feeds":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Name *"
              value={newItem.name || ""}
              onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
              placeholder="e.g., Performance Mix"
            />
            <Input
              label="Manufacturer"
              value={newItem.manufacturer || ""}
              onChange={(e) =>
                setNewItem({ ...newItem, manufacturer: e.target.value })
              }
              placeholder="e.g., Purina"
            />
            <Input
              label="Category"
              value={newItem.category || ""}
              onChange={(e) =>
                setNewItem({ ...newItem, category: e.target.value })
              }
              placeholder="e.g., pellet, sweet feed"
            />
            <Input
              label="Dry Matter %"
              type="number"
              step="0.1"
              value={newItem.dry_matter_percent || ""}
              onChange={(e) =>
                setNewItem({
                  ...newItem,
                  dry_matter_percent: parseFloat(e.target.value) || undefined,
                })
              }
            />
            <Input
              label="DE (Mcal/kg)"
              type="number"
              step="0.1"
              value={newItem.de_mcal_per_kg || ""}
              onChange={(e) =>
                setNewItem({
                  ...newItem,
                  de_mcal_per_kg: parseFloat(e.target.value) || undefined,
                })
              }
            />
          </div>
        );
      case "supplements":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Name *"
              value={newItem.name || ""}
              onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
              placeholder="e.g., Electrolyte Mix"
            />
            <Input
              label="Category"
              value={newItem.category || ""}
              onChange={(e) =>
                setNewItem({ ...newItem, category: e.target.value })
              }
              placeholder="e.g., electrolyte, vitamin"
            />
            <Input
              label="Serving Size (g)"
              type="number"
              step="1"
              value={newItem.serving_size_g || ""}
              onChange={(e) =>
                setNewItem({
                  ...newItem,
                  serving_size_g: parseInt(e.target.value) || undefined,
                })
              }
            />
          </div>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Feed Library</h1>
        <p className="mt-2 text-lg text-gray-600">
          Browse and manage forages, feeds, and supplements
        </p>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {(["forages", "feeds", "supplements"] as LibraryType[]).map(
              (type) => (
                <button
                  key={type}
                  onClick={() => {
                    setActiveTab(type);
                    setSearchTerm("");
                    setShowAddForm(false);
                    setError(null);
                  }}
                  className={`
                  py-2 px-1 border-b-2 font-medium text-sm
                  ${
                    activeTab === type
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }
                `}
                >
                  {getTabLabel(type)}
                </button>
              ),
            )}
          </nav>
        </div>
      </div>

      <div className="space-y-6">
        {/* Search and Add Controls */}
        <Card>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4 items-end">
              <div className="flex-1">
                <Input
                  label="Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={`Search ${activeTab}...`}
                />
              </div>
              <Button
                onClick={() => setShowAddForm(!showAddForm)}
                variant={showAddForm ? "secondary" : "primary"}
              >
                {showAddForm
                  ? "Cancel"
                  : `Add Custom ${getTabLabel(activeTab).slice(0, -1)}`}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Add Form */}
        {showAddForm && (
          <Card>
            <CardHeader>
              <CardTitle>
                Add Custom {getTabLabel(activeTab).slice(0, -1)}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {error && (
                <div className="mb-4 bg-red-50 border border-red-200 rounded-md p-4">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              {renderAddForm()}

              <div className="mt-6 flex justify-end space-x-4">
                <Button variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
                <Button onClick={handleAddItem}>
                  Add {getTabLabel(activeTab).slice(0, -1)}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Items Table */}
        <Card>
          <CardHeader>
            <CardTitle>
              {getTabLabel(activeTab)} ({items.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-6 w-6 border-2 border-blue-600 border-t-transparent mr-3"></div>
                <span className="text-gray-600">Loading...</span>
              </div>
            ) : items.length > 0 ? (
              <Table>
                <TableHeader>{renderTableHeaders()}</TableHeader>
                <TableBody>{items.map(renderTableRow)}</TableBody>
              </Table>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">
                  {searchTerm
                    ? `No ${activeTab} found for "${searchTerm}"`
                    : `No ${activeTab} available`}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Library;

```

---

## frontend/src/pages/About.tsx

```tsx
import React from "react";

const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">About EquiFuel Pro</h1>
        <p className="mt-2 text-lg text-gray-600">
          Professional equine sports nutrition methodology and safety
          information
        </p>
      </div>

      <div className="space-y-8">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Methodology
          </h2>
          <div className="prose text-gray-600">
            <p className="mb-4">
              EquiFuel Pro uses scientifically-based nutritional requirements
              established by the National Research Council (NRC) for horses,
              adapted for different activity levels and sport disciplines.
            </p>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Key Features:
            </h3>
            <ul className="list-disc list-inside space-y-2">
              <li>
                Digestible energy calculations based on horse weight and work
                intensity
              </li>
              <li>
                Protein and amino acid requirements for athletic performance
              </li>
              <li>
                Electrolyte balance for different climates and exercise levels
              </li>
              <li>Calcium:Phosphorus ratio optimization</li>
              <li>Starch load management for metabolic health</li>
              <li>Vitamin and mineral adequacy assessment</li>
            </ul>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Disciplines Supported
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Show Jumping</h3>
              <p className="text-sm text-gray-600">
                High-intensity anaerobic work with specific energy and
                electrolyte needs
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Dressage</h3>
              <p className="text-sm text-gray-600">
                Sustained moderate work requiring balanced nutrition for focus
                and stamina
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Endurance</h3>
              <p className="text-sm text-gray-600">
                Long-duration aerobic exercise with critical electrolyte and fat
                requirements
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Racing</h3>
              <p className="text-sm text-gray-600">
                Maximum intensity performance requiring optimized carbohydrate
                and protein intake
              </p>
            </div>
          </div>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-red-900 mb-4">
            Safety & Disclaimers
          </h2>
          <div className="space-y-4 text-red-800">
            <div className="flex items-start">
              <svg
                className="flex-shrink-0 h-5 w-5 text-red-400 mt-0.5 mr-3"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <div>
                <h3 className="font-medium">
                  Professional Consultation Required
                </h3>
                <p className="text-sm mt-1">
                  This tool provides nutritional analysis for informational
                  purposes only. Always consult with a qualified equine
                  nutritionist, veterinarian, or feed specialist before making
                  significant changes to your horse's diet.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <svg
                className="flex-shrink-0 h-5 w-5 text-red-400 mt-0.5 mr-3"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <div>
                <h3 className="font-medium">Individual Variation</h3>
                <p className="text-sm mt-1">
                  Every horse is unique. Factors such as body condition, health
                  status, metabolism, and individual preferences may require
                  adjustments to calculated recommendations.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <svg
                className="flex-shrink-0 h-5 w-5 text-red-400 mt-0.5 mr-3"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <div>
                <h3 className="font-medium">Gradual Changes</h3>
                <p className="text-sm mt-1">
                  Make dietary changes gradually over 7-14 days to prevent
                  digestive upset. Monitor your horse closely when implementing
                  any feeding program changes.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-blue-900 mb-4">
            Data Sources
          </h2>
          <p className="text-blue-800 text-sm">
            Nutritional requirements and feed composition data are based on:
          </p>
          <ul className="mt-2 text-sm text-blue-800 list-disc list-inside space-y-1">
            <li>
              National Research Council (NRC) Nutrient Requirements of Horses
              (2007)
            </li>
            <li>
              Association of American Feed Control Officials (AAFCO) feed
              composition tables
            </li>
            <li>Published research on equine sports nutrition</li>
            <li>Commercial feed manufacturer specifications</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;

```

---

## frontend/src/pages/StyleGuide.tsx

```tsx
import React, { useState } from "react";
import Card, { CardHeader, CardTitle, CardContent } from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import Tabs, { TabsList, TabsTrigger, TabsContent } from "../components/ui/Tabs";
import Tooltip from "../components/ui/Tooltip";
import Dialog, { DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../components/ui/Dialog";
import Skeleton from "../components/ui/Skeleton";
import AnimatedCard from "../components/ui/AnimatedCard";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";
import { Zap } from "lucide-react";

const sampleChartData = [
  { name: "Meal 1", value: 0.15 },
  { name: "Meal 2", value: 0.18 },
  { name: "Meal 3", value: 0.12 },
  { name: "Meal 4", value: 0.16 },
];

const StyleGuide: React.FC = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState("typography");

  // Redirect in production
  if (import.meta.env.PROD) {
    return (
      <div className="container py-8">
        <Card>
          <CardContent className="py-16 text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Style Guide Not Available
            </h2>
            <p className="text-slate-600">
              The style guide is only available in development mode.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-8 space-y-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          EquiFuel Pro Style Guide
        </h1>
        <p className="text-xl text-slate-600">
          Component showcase and design system documentation
        </p>
        <Badge variant="warning" className="mt-4">
          Development Only
        </Badge>
      </div>

      <Tabs defaultValue={selectedTab}>
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
          <TabsTrigger value="typography">Typography</TabsTrigger>
          <TabsTrigger value="components">Components</TabsTrigger>
          <TabsTrigger value="colors">Colors</TabsTrigger>
          <TabsTrigger value="interactive">Interactive</TabsTrigger>
        </TabsList>

        {/* Typography Tab */}
        <TabsContent value="typography" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Typography Scale</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h1 className="mb-2">Heading 1 - Source Serif Pro</h1>
                <p className="text-sm text-muted-foreground">font-size: 2.25rem (36px)</p>
              </div>
              <div>
                <h2 className="mb-2">Heading 2 - Source Serif Pro</h2>
                <p className="text-sm text-muted-foreground">font-size: 1.875rem (30px)</p>
              </div>
              <div>
                <h3 className="mb-2">Heading 3 - Source Serif Pro</h3>
                <p className="text-sm text-muted-foreground">font-size: 1.5rem (24px)</p>
              </div>
              <div>
                <p className="text-lg mb-2">Body Large - Inter</p>
                <p className="text-sm text-muted-foreground">font-size: 1.125rem (18px)</p>
              </div>
              <div>
                <p className="mb-2">Body Regular - Inter</p>
                <p className="text-sm text-muted-foreground">font-size: 1rem (16px)</p>
              </div>
              <div>
                <p className="text-sm mb-2">Body Small - Inter</p>
                <p className="text-sm text-muted-foreground">font-size: 0.875rem (14px)</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Components Tab */}
        <TabsContent value="components" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Buttons</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Variants</h3>
                <div className="flex flex-wrap gap-3">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="destructive">Destructive</Button>
                  <Button variant="primary" disabled>Disabled</Button>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-4">Sizes</h3>
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="sm">Small (32px)</Button>
                  <Button size="md">Medium (40px)</Button>
                  <Button size="lg">Large (48px)</Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  ✓ All buttons meet 40px minimum touch target for mobile (md and lg sizes)
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">With Icons</h3>
                <div className="flex flex-wrap gap-3">
                  <Button icon={<Zap className="h-4 w-4" />}>With Icon</Button>
                  <Button loading>Loading...</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Badges</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                <Badge variant="default">Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="destructive">Destructive</Badge>
                <Badge variant="info">Info</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Form Inputs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-w-md">
              <Input
                label="Text Input"
                placeholder="Enter text..."
                helperText="This is helper text"
              />
              <Input
                label="With Error"
                placeholder="Invalid input"
                error="This field is required"
              />
              <Select
                label="Select Dropdown"
                options={[
                  { value: "option1", label: "Option 1" },
                  { value: "option2", label: "Option 2" },
                  { value: "option3", label: "Option 3" },
                ]}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Loading Skeletons</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-20 w-full rounded-lg" />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Colors Tab */}
        <TabsContent value="colors" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Brand Colors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <div className="h-20 rounded-lg bg-primary" />
                  <p className="font-medium text-sm">Primary (Brand Teal)</p>
                  <p className="text-xs text-muted-foreground">hsl(174 100% 33%)</p>
                </div>
                <div className="space-y-2">
                  <div className="h-20 rounded-lg bg-secondary" />
                  <p className="font-medium text-sm">Secondary</p>
                  <p className="text-xs text-muted-foreground">hsl(210 40% 96%)</p>
                </div>
                <div className="space-y-2">
                  <div className="h-20 rounded-lg bg-destructive" />
                  <p className="font-medium text-sm">Destructive (Error)</p>
                  <p className="text-xs text-muted-foreground">hsl(0 84.2% 60.2%)</p>
                </div>
                <div className="space-y-2">
                  <div className="h-20 rounded-lg bg-green-500" />
                  <p className="font-medium text-sm">Success</p>
                  <p className="text-xs text-muted-foreground">green-500</p>
                </div>
                <div className="space-y-2">
                  <div className="h-20 rounded-lg bg-yellow-500" />
                  <p className="font-medium text-sm">Warning</p>
                  <p className="text-xs text-muted-foreground">yellow-500</p>
                </div>
                <div className="space-y-2">
                  <div className="h-20 rounded-lg bg-blue-500" />
                  <p className="font-medium text-sm">Info</p>
                  <p className="text-xs text-muted-foreground">blue-500</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Semantic Colors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="h-16 rounded-lg bg-background border border-border flex items-center justify-center">
                    <p className="text-foreground">Background</p>
                  </div>
                  <p className="text-xs text-muted-foreground">Base background color</p>
                </div>
                <div className="space-y-2">
                  <div className="h-16 rounded-lg bg-card border border-border flex items-center justify-center">
                    <p className="text-card-foreground">Card</p>
                  </div>
                  <p className="text-xs text-muted-foreground">Card background</p>
                </div>
                <div className="space-y-2">
                  <div className="h-16 rounded-lg bg-muted border border-border flex items-center justify-center">
                    <p className="text-muted-foreground">Muted</p>
                  </div>
                  <p className="text-xs text-muted-foreground">Muted background with muted text</p>
                </div>
                <div className="space-y-2">
                  <div className="h-16 rounded-lg bg-accent border border-border flex items-center justify-center">
                    <p className="text-accent-foreground">Accent</p>
                  </div>
                  <p className="text-xs text-muted-foreground">Accent background</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900 text-white">
            <CardHeader>
              <CardTitle className="text-white">Dark Mode Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-300 mb-4">
                Toggle dark mode using the button in the navigation bar to see the full theme.
              </p>
              <div className="flex gap-2">
                <Badge variant="default">Default</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Interactive Tab */}
        <TabsContent value="interactive" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Tooltips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-4">
                <Tooltip content="This is a helpful tooltip">
                  <Button variant="secondary">Hover for Tooltip</Button>
                </Tooltip>
                <Tooltip content="Tooltips help explain complex features">
                  <span className="inline-flex items-center gap-1 text-sm text-muted-foreground cursor-help">
                    What's this? 
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                    </svg>
                  </span>
                </Tooltip>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Dialogs (Modals)</CardTitle>
            </CardHeader>
            <CardContent>
              <Button onClick={() => setDialogOpen(true)}>Open Dialog</Button>
              
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Example Dialog</DialogTitle>
                    <DialogDescription>
                      This is an example dialog with focus trap. Try pressing Tab to cycle through buttons, or ESC to close.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4">
                    <p className="text-sm text-muted-foreground">
                      Dialog content goes here. The dialog automatically traps focus and prevents interaction with the background.
                    </p>
                  </div>
                  <DialogFooter>
                    <Button variant="ghost" onClick={() => setDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={() => setDialogOpen(false)}>
                      Confirm
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Motion & Animations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground mb-4">
                AnimatedCard components fade in and slide up on mount. Respects prefers-reduced-motion.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <AnimatedCard delay={0}>
                  <div className="p-4">
                    <h4 className="font-semibold mb-2">Animated Card 1</h4>
                    <p className="text-sm text-muted-foreground">
                      Animates on mount with 0ms delay
                    </p>
                  </div>
                </AnimatedCard>
                <AnimatedCard delay={100}>
                  <div className="p-4">
                    <h4 className="font-semibold mb-2">Animated Card 2</h4>
                    <p className="text-sm text-muted-foreground">
                      Animates on mount with 100ms delay
                    </p>
                  </div>
                </AnimatedCard>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Charts (Recharts)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sampleChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <RechartsTooltip 
                      contentStyle={{ 
                        backgroundColor: "hsl(var(--card))", 
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px"
                      }} 
                    />
                    <Bar dataKey="value" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Example starch load per meal chart using Recharts library
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card className="bg-brand-50 border-brand-200">
        <CardContent className="py-6">
          <h3 className="text-lg font-semibold text-brand-900 mb-2">
            Accessibility Features
          </h3>
          <ul className="space-y-2 text-sm text-brand-800">
            <li className="flex items-start">
              <svg className="h-5 w-5 text-brand-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Focus-visible rings on all interactive elements (Tab to see)
            </li>
            <li className="flex items-start">
              <svg className="h-5 w-5 text-brand-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              ARIA labels and semantic HTML throughout
            </li>
            <li className="flex items-start">
              <svg className="h-5 w-5 text-brand-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Respects prefers-reduced-motion for animations
            </li>
            <li className="flex items-start">
              <svg className="h-5 w-5 text-brand-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Touch targets ≥40px for mobile usability
            </li>
            <li className="flex items-start">
              <svg className="h-5 w-5 text-brand-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              WCAG AA contrast compliance in both light and dark modes
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default StyleGuide;

```

---

## backend/pyproject.toml

```toml
[tool.poetry]
name = "equifuel-pro-backend"
version = "0.1.0"
description = "EquiFuel Pro backend API for equine sports nutrition"
authors = ["Your Name <your@email.com>"]
readme = "README.md"
packages = [{include = "app"}]

[tool.poetry.dependencies]
python = "^3.11"
fastapi = "^0.104.1"
uvicorn = {extras = ["standard"], version = "^0.24.0"}
sqlalchemy = "^2.0.23"
pydantic = "^2.5.0"
pydantic-settings = "^2.1.0"
alembic = "^1.12.1"

[tool.poetry.group.dev.dependencies]
pytest = "^7.4.3"
pytest-asyncio = "^0.21.1"
httpx = "^0.25.2"
black = "^25.9.0"
isort = "^6.0.1"
ruff = "^0.13.1"

[build-system]
requires = ["poetry-core"]
build-backend = "poetry.core.masonry.api"

[tool.pytest.ini_options]
testpaths = ["tests"]
python_files = ["test_*.py"]
python_functions = ["test_*"]
asyncio_mode = "auto"
```

---

## backend/app/main.py

```py
from fastapi import Depends, FastAPI, HTTPException, UploadFile
from fastapi.responses import HTMLResponse
from typing import List
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from .db import get_db
from .schemas import (
    AnalyzeRequest, AnalyzeResponse, WhatIfRequest, WhatIfResponse, 
    HorseProfile, DietInput, Recommendation, SupplementItem, ForageItem,
    ForageLotCreate, ForageLotResponse, PlanPDFRequest, LibrarySupplementResponse,
    FeedSheetResponse, FeedSheetItem, ShareTokenCreate, ShareTokenResponse, ShareResponse
)
from .engine import estimate_requirements, analyze_intake, compare, recommend, check_timing
from .safety import ul_warnings
from .forage_lots import create_forage_lot, get_forage_lots, get_forage_lot, update_forage_lot
from .requirements import get_discipline_presets
import csv
import io
import html
import secrets
from datetime import datetime

app = FastAPI(title="EquiFuel Pro API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], allow_credentials=True,
    allow_methods=["*"], allow_headers=["*"]
)

@app.get("/api/healthz")
def healthz():
    return {"status": "ok"}

@app.get("/api/requirements/presets")
def discipline_presets():
    """Get discipline and workload multipliers used by the engine"""
    return get_discipline_presets()

@app.post("/api/analyze", response_model=AnalyzeResponse)
def analyze_nutrition(request: AnalyzeRequest, db: Session = Depends(get_db)):
    horse: HorseProfile = request.horse_profile
    diet: DietInput = request.diet

    reqs = estimate_requirements(horse, request.overrides)
    intake = analyze_intake(diet, horse.weight_kg, db)
    gaps = compare(intake, reqs)
    recs = recommend(intake, reqs, horse, diet, request.schedule)
    
    # Check feeding schedule timing if provided
    timing_warnings = check_timing(diet, request.schedule, horse.weight_kg)
    for warning in timing_warnings:
        recs.append(Recommendation(
            title="Adjust meal timing before work",
            impact_estimate={},
            why=warning,
            how_to_apply="Schedule grain meals >4 hours before intense work, or split into smaller portions.",
            risk_notes="Grain feeding <4h pre-exercise increases digestive upset and colic risk."
        ))
    
    # Check for Upper Limit violations and add safety recommendations
    ul_violations = ul_warnings(intake, horse)
    for violation in ul_violations:
        safety_rec = Recommendation(
            title="⚠️ Over safe upper limit",
            impact_estimate={},
            why=violation,
            how_to_apply="Review and reduce overlapping vitamin/mineral products. Consult veterinarian.",
            risk_notes="Reduce overlapping vit/min products",
            discipline_tag=None,
            citations="NRC toxicity guidelines; veterinary toxicology"
        )
        recs.insert(0, safety_rec)  # Insert at beginning for visibility

    # Check for competition-restricted supplements
    if intake.flagged_supplements and horse.discipline != "general":
        flagged_list = ", ".join(intake.flagged_supplements)
        competition_rec = Recommendation(
            title="Competition Risk",
            impact_estimate={},
            why=f"The following supplements may be restricted in competition: {flagged_list}",
            how_to_apply="Check FEI/USEF rules; remove before competition",
            risk_notes="Check FEI/USEF rules; remove before competition",
            discipline_tag=horse.discipline,
            citations=None
        )
        recs.insert(0, competition_rec)  # Insert at beginning for visibility

    education = [
        "Forage first; add fat for safe extra calories.",
        "Salt daily; electrolytes around hard work.",
        "Avoid big grain meals within 4 hours of intense exercise."
    ]
    return AnalyzeResponse(
        requirements=reqs, intake=intake,
        gaps_excesses=gaps, recommendations=recs,
        education_snippets=education
    )

@app.post("/api/whatif", response_model=WhatIfResponse)
def whatif_analysis(request: WhatIfRequest, db: Session = Depends(get_db)):
    from copy import deepcopy
    
    horse: HorseProfile = request.horse_profile
    diet: DietInput = deepcopy(request.diet)  # Clone the diet
    tweaks = request.tweaks
    
    # Add temporary oil as a pseudo-feed if specified
    if tweaks.oil_ml is not None and tweaks.oil_ml > 0:
        # Convert oil ml to kg: 1ml oil ≈ 0.00092 kg
        # Oil provides ~9.0 Mcal DE/kg, minimal protein/lysine
        oil_kg = tweaks.oil_ml * 0.00092
        oil_feed = ForageItem(
            name="Oil (temp)",
            type="fat",
            dm_percent=99.0,
            amount_kg_asfed_per_day=oil_kg,
            de_mcal_per_kg=9.0,
            crude_protein_percent=0.0,
            calcium_percent=0.0,
            phosphorus_percent=0.0,
            starch_percent=0.0
        )
        diet.forages.append(oil_feed)
    
    # Add temporary alfalfa forage if specified
    if tweaks.alfalfa_kg is not None and tweaks.alfalfa_kg > 0:
        alfalfa_forage = ForageItem(
            name="Alfalfa (temp)",
            type="legume",
            dm_percent=90.0,
            amount_kg_asfed_per_day=tweaks.alfalfa_kg,
            de_mcal_per_kg=2.24,
            crude_protein_percent=18.0,
            calcium_percent=1.3,
            phosphorus_percent=0.22,
            starch_percent=0.0
        )
        diet.forages.append(alfalfa_forage)
    
    # Analyze the modified diet
    reqs = estimate_requirements(horse)
    intake = analyze_intake(diet, horse.weight_kg)
    gaps = compare(intake, reqs)
    
    return WhatIfResponse(
        intake=intake,
        requirements=reqs,
        gaps_excesses=gaps
    )

# Forage Lot endpoints
@app.post("/api/forage-lots", response_model=ForageLotResponse)
def create_or_update_forage_lot(forage_lot: ForageLotCreate, db: Session = Depends(get_db)):
    """Create or update a forage lot analysis"""
    return create_forage_lot(db, forage_lot)

@app.get("/api/forage-lots", response_model=List[ForageLotResponse])
def list_forage_lots(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """List all forage lots"""
    return get_forage_lots(db, skip, limit)

@app.get("/api/forage-lots/{lot_id}", response_model=ForageLotResponse)
def get_forage_lot_by_id(lot_id: int, db: Session = Depends(get_db)):
    """Get a specific forage lot"""
    lot = get_forage_lot(db, lot_id)
    if not lot:
        raise HTTPException(status_code=404, detail="Forage lot not found")
    return lot

@app.put("/api/forage-lots/{lot_id}", response_model=ForageLotResponse)
def update_forage_lot_by_id(lot_id: int, forage_lot: ForageLotCreate, db: Session = Depends(get_db)):
    """Update a forage lot"""
    updated_lot = update_forage_lot(db, lot_id, forage_lot)
    if not updated_lot:
        raise HTTPException(status_code=404, detail="Forage lot not found")
    return updated_lot

# Library endpoints
@app.get("/api/library/supplements")
def get_library_supplements(
    search: str = None,
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """Get library supplements with optional search filter"""
    from .models import LibrarySupplement
    
    query = db.query(LibrarySupplement).order_by(LibrarySupplement.id.asc())
    
    if search:
        query = query.filter(LibrarySupplement.name.ilike(f"%{search}%"))
    
    total_count = query.count()
    items = query.offset(skip).limit(limit).all()
    
    # Convert to dict to ensure all fields are serialized properly
    items_data = []
    for item in items:
        item_dict = {
            "id": item.id,
            "name": item.name,
            "manufacturer": item.manufacturer,
            "category": item.category,
            "form": item.form,
            "serving_size_g": item.serving_size_g,
            "description": item.description,
            "doping_flag_bool": item.doping_flag_bool,
            "doping_notes": item.doping_notes,
            "created_at": item.created_at,
            "updated_at": item.updated_at
        }
        items_data.append(item_dict)
    
    return {
        "items": items_data,
        "total_count": total_count,
        "skip": skip,
        "limit": limit
    }

@app.get("/api/library/forages")
def get_library_forages(
    search: str = None,
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """Get library forages with optional search filter"""
    from .models import LibraryForage
    
    query = db.query(LibraryForage)
    
    if search:
        query = query.filter(LibraryForage.name.ilike(f"%{search}%"))
    
    total_count = query.count()
    items = query.offset(skip).limit(limit).all()
    
    return {
        "items": items,
        "total_count": total_count,
        "skip": skip,
        "limit": limit
    }

@app.get("/api/library/feeds")
def get_library_feeds(
    search: str = None,
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """Get library feeds with optional search filter"""
    from .models import LibraryFeed
    
    query = db.query(LibraryFeed)
    
    if search:
        query = query.filter(LibraryFeed.name.ilike(f"%{search}%"))
    
    total_count = query.count()
    items = query.offset(skip).limit(limit).all()
    
    return {
        "items": items,
        "total_count": total_count,
        "skip": skip,
        "limit": limit
    }

# CSV import temporarily disabled - requires python-multipart package

def format_nutrient_table(intake, requirements):
    """Format intake vs requirements as HTML table with proper escaping"""
    nutrients = [
        ("DE (Mcal/day)", intake.de_mcal_per_day, requirements.de_mcal_per_day, 1),
        ("Crude Protein (g/day)", intake.cp_g_per_day, requirements.cp_g_per_day, 0),
        ("Lysine (g/day)", intake.lysine_g_per_day, requirements.lysine_g_per_day, 1),
        ("Sodium (g/day)", intake.na_g_per_day, requirements.na_g_per_day, 1),
        ("Potassium (g/day)", intake.k_g_per_day, requirements.k_g_per_day, 1),
        ("Chloride (g/day)", intake.cl_g_per_day, requirements.cl_g_per_day, 1),
        ("Calcium (g/day)", intake.ca_g_per_day, requirements.ca_g_per_day, 1),
        ("Phosphorus (g/day)", intake.p_g_per_day, requirements.p_g_per_day, 1),
        ("Vitamin E (IU/day)", intake.vit_e_iu_per_day, requirements.vit_e_iu_per_day, 0),
    ]
    
    table_html = """
    <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
        <thead>
            <tr style="background-color: #f8f9fa;">
                <th style="border: 1px solid #ddd; padding: 12px; text-align: left;">Nutrient</th>
                <th style="border: 1px solid #ddd; padding: 12px; text-align: center;">Current Intake</th>
                <th style="border: 1px solid #ddd; padding: 12px; text-align: center;">Requirement</th>
                <th style="border: 1px solid #ddd; padding: 12px; text-align: center;">Status</th>
            </tr>
        </thead>
        <tbody>
    """
    
    for nutrient, intake_val, req_val, decimals in nutrients:
        # Format values safely
        intake_str = f"{intake_val:.{decimals}f}"
        req_str = f"{req_val:.{decimals}f}"
        
        # Calculate status safely
        if intake_val >= req_val * 0.9:
            status = "✓ Met"
            status_color = "#28a745"
        elif intake_val >= req_val * 0.7:
            status = "⚠ Low"
            status_color = "#ffc107"
        else:
            status = "✗ Deficit"
            status_color = "#dc3545"
        
        # Escape all content
        nutrient_safe = html.escape(nutrient)
        intake_safe = html.escape(intake_str)
        req_safe = html.escape(req_str)
        status_safe = html.escape(status)
        
        table_html += f"""
            <tr>
                <td style="border: 1px solid #ddd; padding: 8px; font-weight: 500;">{nutrient_safe}</td>
                <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">{intake_safe}</td>
                <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">{req_safe}</td>
                <td style="border: 1px solid #ddd; padding: 8px; text-align: center; color: {status_color}; font-weight: bold;">{status_safe}</td>
            </tr>
        """
    
    # Add Ca:P ratio row separately with proper calculation
    if intake.p_g_per_day > 0:
        ca_p_ratio = intake.ca_g_per_day / intake.p_g_per_day
        ratio_str = f"{ca_p_ratio:.1f}:1"
        if 1.5 <= ca_p_ratio <= 3.0:
            ratio_status = "✓ Good"
            ratio_color = "#28a745"
        else:
            ratio_status = "⚠ Check"
            ratio_color = "#ffc107"
    else:
        ratio_str = "N/A"
        ratio_status = "?"
        ratio_color = "#6c757d"
    
    table_html += f"""
        <tr>
            <td style="border: 1px solid #ddd; padding: 8px; font-weight: 500;">{html.escape("Ca:P Ratio")}</td>
            <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">{html.escape(ratio_str)}</td>
            <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">{html.escape("1.5-3.0:1")}</td>
            <td style="border: 1px solid #ddd; padding: 8px; text-align: center; color: {ratio_color}; font-weight: bold;">{html.escape(ratio_status)}</td>
        </tr>
    """
    
    table_html += """
        </tbody>
    </table>
    """
    return table_html

@app.post("/api/plan/pdf", response_class=HTMLResponse)
def generate_plan_pdf(request: PlanPDFRequest):
    """Generate HTML nutrition plan for PDF conversion"""
    analysis = request.analyze_response
    horse = request.horse_profile
    diet = request.diet_input
    
    # Get top 5 recommendations (excluding safety warnings for this section)
    top_recs = [rec for rec in analysis.recommendations[:5] if "⚠️" not in rec.title and "Over safe upper limit" not in rec.title]
    
    # Format safety warnings
    safety_warnings = [rec for rec in analysis.recommendations if "⚠️" in rec.title or "Over safe upper limit" in rec.title]
    
    # Safely escape all user content
    horse_name_safe = html.escape(horse.name)
    discipline_safe = html.escape(horse.discipline.replace('_', ' ').title())
    workload_safe = html.escape(horse.workload_level.replace('_', ' ').title())
    climate_safe = html.escape(horse.climate.title())
    
    # Generate HTML content with escaped values
    html_content = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>EquiFuel Pro Nutrition Plan - {horse_name_safe}</title>
        <style>
            @page {{
                size: A4;
                margin: 1in;
            }}
            body {{
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                line-height: 1.4;
                color: #333;
                margin: 0;
                padding: 0;
            }}
            .header {{
                text-align: center;
                border-bottom: 3px solid #2563eb;
                padding-bottom: 20px;
                margin-bottom: 30px;
            }}
            .header h1 {{
                color: #1e40af;
                margin: 0 0 10px 0;
                font-size: 24px;
            }}
            .header .subtitle {{
                color: #6b7280;
                font-size: 14px;
                margin: 5px 0;
            }}
            .section {{
                margin-bottom: 25px;
                page-break-inside: avoid;
            }}
            .section h2 {{
                color: #1e40af;
                border-left: 4px solid #2563eb;
                padding-left: 10px;
                margin-bottom: 15px;
                font-size: 18px;
            }}
            .horse-info {{
                background-color: #f8f9fa;
                padding: 15px;
                border-radius: 8px;
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 15px;
            }}
            .horse-info div {{
                margin: 5px 0;
            }}
            .horse-info strong {{
                color: #374151;
            }}
            .recommendation {{
                border: 1px solid #e5e7eb;
                border-radius: 6px;
                padding: 15px;
                margin-bottom: 15px;
                background-color: #ffffff;
            }}
            .recommendation h3 {{
                color: #1f2937;
                margin: 0 0 8px 0;
                font-size: 16px;
            }}
            .recommendation .why {{
                color: #4b5563;
                font-style: italic;
                margin-bottom: 8px;
            }}
            .recommendation .how {{
                color: #374151;
                margin-bottom: 8px;
            }}
            .recommendation .risk {{
                color: #dc2626;
                font-size: 14px;
                background-color: #fef2f2;
                padding: 8px;
                border-radius: 4px;
                border-left: 3px solid #dc2626;
            }}
            .safety-warning {{
                background-color: #fef2f2;
                border: 2px solid #dc2626;
                border-radius: 8px;
                padding: 15px;
                margin-bottom: 20px;
            }}
            .safety-warning h3 {{
                color: #dc2626;
                margin: 0 0 10px 0;
            }}
            .footer {{
                text-align: center;
                color: #6b7280;
                font-size: 12px;
                border-top: 1px solid #e5e7eb;
                padding-top: 15px;
                margin-top: 30px;
            }}
            table {{
                font-size: 14px;
            }}
        </style>
    </head>
    <body>
        <div class="header">
            <h1>EquiFuel Pro Nutrition Plan</h1>
            <div class="subtitle">Professional Equine Sports Nutrition Analysis</div>
            <div class="subtitle">Generated on {datetime.now().strftime('%B %d, %Y')}</div>
        </div>

        <div class="section">
            <h2>Horse Profile</h2>
            <div class="horse-info">
                <div><strong>Name:</strong> {horse_name_safe}</div>
                <div><strong>Weight:</strong> {horse.weight_kg} kg</div>
                <div><strong>Age:</strong> {horse.age_years} years</div>
                <div><strong>Discipline:</strong> {discipline_safe}</div>
                <div><strong>Workload:</strong> {workload_safe}</div>
                <div><strong>Climate:</strong> {climate_safe}</div>
            </div>
        </div>

        <div class="section">
            <h2>Nutritional Analysis - Intake vs Requirements</h2>
            {format_nutrient_table(analysis.intake, analysis.requirements)}
        </div>"""
        
    # Add safety warnings section with escaped content
    if safety_warnings:
        for rec in safety_warnings:
            title_safe = html.escape(rec.title)
            why_safe = html.escape(rec.why) if rec.why else ""
            how_safe = html.escape(rec.how_to_apply) if rec.how_to_apply else ""
            risk_safe = html.escape(rec.risk_notes) if rec.risk_notes else ""
            
            html_content += f"""
        <div class="safety-warning">
            <h3>{title_safe}</h3>
            <div><strong>Issue:</strong> {why_safe}</div>
            <div><strong>Action:</strong> {how_safe}</div>
            {f'<div class="risk"><strong>Important:</strong> {risk_safe}</div>' if risk_safe else ''}
        </div>"""

    html_content += """
        <div class="section">
            <h2>Top Nutrition Recommendations</h2>"""
    
    # Add recommendations with escaped content
    for rec in top_recs:
        title_safe = html.escape(rec.title)
        why_safe = html.escape(rec.why) if rec.why else ""
        how_safe = html.escape(rec.how_to_apply) if rec.how_to_apply else ""
        risk_safe = html.escape(rec.risk_notes) if rec.risk_notes else ""
        
        html_content += f"""
            <div class="recommendation">
                <h3>{title_safe}</h3>
                <div class="why"><strong>Why:</strong> {why_safe}</div>
                <div class="how"><strong>How to Apply:</strong> {how_safe}</div>
                {f'<div class="risk"><strong>Caution:</strong> {risk_safe}</div>' if risk_safe else ''}
            </div>"""

    html_content += """
        </div>

        <div class="footer">
            <p>This analysis is for educational purposes and should be reviewed with a qualified equine nutritionist or veterinarian.</p>
            <p>EquiFuel Pro - Professional Equine Sports Nutrition Management</p>
        </div>
    </body>
    </html>
    """
    
    return HTMLResponse(content=html_content)


# Helper functions for new endpoints
def calculate_scoops(amount_grams: float, amount_ml: float, item_type: str, form: str = "powder") -> str:
    """Calculate scoop equivalents for feed items"""
    # Scoop constants as specified in requirements
    SCOOP_CONSTANTS = {
        "oil_ml_per_scoop": 120,  # 120 ml oil = 1 scoop
        "pellets_g_per_cup": 100,  # 1 cup pellets = 100g
        "powder_g_per_scoop": 15,  # Approximate for powder supplements
    }
    
    if item_type == "supplement" and form == "liquid" and amount_ml:
        scoops = amount_ml / SCOOP_CONSTANTS["oil_ml_per_scoop"]
        return f"{scoops:.1f} scoops" if scoops >= 1 else f"{amount_ml:.0f} ml"
    elif item_type in ["feed", "forage"] and amount_grams:
        cups = amount_grams / SCOOP_CONSTANTS["pellets_g_per_cup"]
        return f"{cups:.1f} cups" if cups >= 1 else f"{amount_grams:.0f} g"
    elif item_type == "supplement" and amount_grams:
        scoops = amount_grams / SCOOP_CONSTANTS["powder_g_per_scoop"]
        return f"{scoops:.1f} scoops" if scoops >= 1 else f"{amount_grams:.0f} g"
    
    return f"{amount_grams:.0f} g" if amount_grams else f"{amount_ml:.0f} ml"


def generate_share_token() -> str:
    """Generate a secure random token for sharing"""
    return secrets.token_urlsafe(32)


# New endpoints for feed sheet and sharing
@app.get("/api/feedsheet", response_model=FeedSheetResponse)
def get_feed_sheet(horse_id: int, db: Session = Depends(get_db)):
    """Generate a printable feed sheet for a horse"""
    from .models import Horse, Diet, DietForage, DietFeed, DietSupplement
    from .models import LibrarySupplement, LibraryFeed, ForageLot
    
    # Get horse info
    horse = db.query(Horse).filter(Horse.id == horse_id).first()
    if not horse:
        raise HTTPException(status_code=404, detail="Horse not found")
    
    # Get the most recent diet for this horse
    diet = db.query(Diet).filter(Diet.horse_id == horse_id).order_by(Diet.created_at.desc()).first()
    if not diet:
        raise HTTPException(status_code=404, detail="No diet found for this horse")
    
    items = []
    meals = ["AM", "Lunch", "PM"]
    
    # Process forages - assume split evenly across meals
    diet_forages = db.query(DietForage).filter(DietForage.diet_id == diet.id).all()
    for diet_forage in diet_forages:
        forage_lot = db.query(ForageLot).filter(ForageLot.id == diet_forage.forage_lot_id).first()
        if forage_lot:
            amount_per_meal = diet_forage.amount_kg_per_day * 1000 / len(meals)  # Convert to grams and split
            for meal in meals:
                scoops = calculate_scoops(amount_per_meal, 0, "forage")
                items.append(FeedSheetItem(
                    meal=meal,
                    item_type="forage",
                    name=forage_lot.name,
                    amount_grams=amount_per_meal,
                    scoops=scoops
                ))
    
    # Process feeds - assume split between AM and PM meals
    diet_feeds = db.query(DietFeed).filter(DietFeed.diet_id == diet.id).all()
    for diet_feed in diet_feeds:
        feed = db.query(LibraryFeed).filter(LibraryFeed.id == diet_feed.feed_id).first()
        if feed:
            amount_per_meal = diet_feed.amount_kg_per_day * 1000 / 2  # Convert to grams and split between AM/PM
            for meal in ["AM", "PM"]:
                scoops = calculate_scoops(amount_per_meal, 0, "feed")
                items.append(FeedSheetItem(
                    meal=meal,
                    item_type="feed",
                    name=feed.name,
                    amount_grams=amount_per_meal,
                    scoops=scoops
                ))
    
    # Process supplements - assume all in AM meal
    diet_supplements = db.query(DietSupplement).filter(DietSupplement.diet_id == diet.id).all()
    for diet_supplement in diet_supplements:
        supplement = db.query(LibrarySupplement).filter(LibrarySupplement.id == diet_supplement.supplement_id).first()
        if supplement:
            # Convert servings to grams/ml based on serving size
            amount_g = diet_supplement.servings_per_day * (supplement.serving_size_g or 15)
            scoops = calculate_scoops(amount_g, 0, "supplement", supplement.form or "powder")
            
            notes = ""
            if supplement.doping_flag_bool:
                notes = "⚠️ Competition Risk - Check regulations before competing"
            
            items.append(FeedSheetItem(
                meal="AM",
                item_type="supplement",
                name=supplement.name,
                amount_grams=amount_g,
                scoops=scoops,
                notes=notes
            ))
    
    scoop_constants = {
        "Oil": "120 ml = 1 scoop",
        "Pellets/Feed": "100 g = 1 cup",
        "Powder Supplements": "15 g = 1 scoop"
    }
    
    return FeedSheetResponse(
        horse_name=horse.name,
        created_date=datetime.now().strftime("%Y-%m-%d"),
        items=items,
        scoop_constants=scoop_constants
    )


@app.post("/api/share", response_model=ShareTokenResponse)
def create_share_link(request: ShareTokenCreate, db: Session = Depends(get_db)):
    """Create a shareable read-only link for a horse's diet analysis"""
    from .models import Horse, ShareToken
    
    # Verify horse exists
    horse = db.query(Horse).filter(Horse.id == request.horse_id).first()
    if not horse:
        raise HTTPException(status_code=404, detail="Horse not found")
    
    # Generate token
    token = generate_share_token()
    
    # Save token to database
    share_token = ShareToken(
        token=token,
        horse_id=request.horse_id
    )
    db.add(share_token)
    db.commit()
    
    # Return token and share URL
    share_url = f"/share/{token}"
    return ShareTokenResponse(
        token=token,
        share_url=share_url
    )


@app.get("/api/share/{token}", response_model=ShareResponse)
def get_shared_diet(token: str, db: Session = Depends(get_db)):
    """Get read-only access to a diet analysis via share token"""
    from .models import ShareToken, Horse, Diet
    
    # Find token
    share_token = db.query(ShareToken).filter(ShareToken.token == token).first()
    if not share_token:
        raise HTTPException(status_code=404, detail="Share link not found or expired")
    
    # Get horse
    horse = db.query(Horse).filter(Horse.id == share_token.horse_id).first()
    if not horse:
        raise HTTPException(status_code=404, detail="Horse not found")
    
    # Get most recent diet
    diet = db.query(Diet).filter(Diet.horse_id == horse.id).order_by(Diet.created_at.desc()).first()
    if not diet:
        raise HTTPException(status_code=404, detail="No diet found for this horse")
    
    # Build horse profile from horse data
    horse_profile = HorseProfile(
        name=horse.name,
        weight_kg=horse.weight_kg,
        age_years=int(horse.age_years or 10),
        discipline="general",  # Default since not stored in horse model yet
        workload_level=horse.activity_level or "moderate"
    )
    
    # Create a basic diet input and run analysis
    diet_input = DietInput(forages=[], feeds=[], supplements=[])
    
    # Run analysis to get current results
    reqs = estimate_requirements(horse_profile, None)
    intake = analyze_intake(diet_input, horse.weight_kg, db)
    gaps = compare(intake, reqs)
    recs = recommend(intake, reqs, horse_profile, diet_input, None)
    
    analysis_result = AnalyzeResponse(
        requirements=reqs,
        intake=intake,
        gaps=gaps,
        recommendations=recs
    )
    
    return ShareResponse(
        horse_profile=horse_profile,
        analysis_result=analysis_result,
        created_at=share_token.created_at
    )
```

---

## backend/app/models.py

```py
from sqlalchemy import (
    Boolean,
    Column,
    DateTime,
    Float,
    ForeignKey,
    Integer,
    String,
    Text,
    Enum,
)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from .db import Base


class Horse(Base):
    """Horse model for tracking individual horses"""

    __tablename__ = "horses"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, index=True)
    breed = Column(String(50))
    age_years = Column(Float)
    weight_kg = Column(Float, nullable=False)
    body_condition_score = Column(Float)  # 1-9 scale
    activity_level = Column(String(20), nullable=False)  # maintenance, light_work, etc.
    life_stage = Column(String(20), nullable=False)  # mature, growing, lactating, etc.
    sex = Column(String(10))  # mare, gelding, stallion

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    diets = relationship("Diet", back_populates="horse")


class ForageLot(Base):
    """Forage lot analysis data for precision nutrition"""
    
    __tablename__ = "forage_lots"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, index=True)
    source = Column(Enum("Lab", "Typical", "Label", name="source_type"), nullable=False, default="Typical")
    
    # Nutritional composition (all percentages on dry matter basis)
    dm_percent = Column(Float, nullable=False)  # Dry matter percentage
    de_mcal_per_kg = Column(Float, nullable=False)  # Digestible energy
    cp_percent = Column(Float, nullable=False)  # Crude protein
    nsc_percent = Column(Float)  # Non-structural carbohydrates (optional)
    ca_percent = Column(Float, nullable=False)  # Calcium
    p_percent = Column(Float, nullable=False)  # Phosphorus
    k_percent = Column(Float)  # Potassium
    na_percent = Column(Float)  # Sodium
    cl_percent = Column(Float)  # Chloride
    
    # Additional information
    notes = Column(Text)  # Lab notes, sampling info, etc.
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())


class RequirementProfile(Base):
    """Nutritional requirement profiles for different horse types/activities"""

    __tablename__ = "requirement_profiles"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, unique=True)
    activity_level = Column(String(20), nullable=False)
    life_stage = Column(String(20), nullable=False)

    # Energy requirements (per kg body weight)
    de_mcal_per_kg = Column(Float, nullable=False)  # Digestible Energy
    me_mcal_per_kg = Column(Float)  # Metabolizable Energy

    # Protein requirements (per kg body weight)
    crude_protein_g_per_kg = Column(Float, nullable=False)
    lysine_g_per_kg = Column(Float)

    # Mineral requirements (per day)
    calcium_g_per_day = Column(Float)
    phosphorus_g_per_day = Column(Float)
    magnesium_g_per_day = Column(Float)
    potassium_g_per_day = Column(Float)
    sodium_g_per_day = Column(Float)
    chloride_g_per_day = Column(Float)

    # Trace minerals (per day)
    iron_mg_per_day = Column(Float)
    zinc_mg_per_day = Column(Float)
    copper_mg_per_day = Column(Float)
    manganese_mg_per_day = Column(Float)
    selenium_mg_per_day = Column(Float)

    # Vitamins (per day)
    vitamin_a_iu_per_day = Column(Float)
    vitamin_d_iu_per_day = Column(Float)
    vitamin_e_iu_per_day = Column(Float)
    thiamine_mg_per_day = Column(Float)
    riboflavin_mg_per_day = Column(Float)

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())


class LibraryForage(Base):
    """Library of forage nutritional values"""

    __tablename__ = "library_forages"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, index=True)
    category = Column(String(50))  # hay, pasture, haylage, etc.
    description = Column(Text)

    # Nutritional composition (per kg dry matter)
    dry_matter_percent = Column(Float, nullable=False)
    de_mcal_per_kg = Column(Float)  # Digestible Energy
    crude_protein_percent = Column(Float)
    ndf_percent = Column(Float)  # Neutral Detergent Fiber
    adf_percent = Column(Float)  # Acid Detergent Fiber

    # Minerals (per kg dry matter)
    calcium_percent = Column(Float)
    phosphorus_percent = Column(Float)
    magnesium_percent = Column(Float)
    potassium_percent = Column(Float)

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    diet_forages = relationship("DietForage", back_populates="forage")


class LibraryFeed(Base):
    """Library of commercial feed nutritional values"""

    __tablename__ = "library_feeds"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, index=True)
    manufacturer = Column(String(100))
    category = Column(String(50))  # concentrate, grain, pellet, etc.
    description = Column(Text)

    # Nutritional composition (per kg as-fed)
    dry_matter_percent = Column(Float, nullable=False)
    de_mcal_per_kg = Column(Float)  # Digestible Energy
    crude_protein_percent = Column(Float)
    crude_fat_percent = Column(Float)
    crude_fiber_percent = Column(Float)
    starch_percent = Column(Float)
    sugar_percent = Column(Float)

    # Minerals (per kg as-fed)
    calcium_percent = Column(Float)
    phosphorus_percent = Column(Float)
    magnesium_percent = Column(Float)
    potassium_percent = Column(Float)
    sodium_percent = Column(Float)

    # Vitamins (per kg as-fed)
    vitamin_a_iu_per_kg = Column(Float)
    vitamin_d_iu_per_kg = Column(Float)
    vitamin_e_iu_per_kg = Column(Float)

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    diet_feeds = relationship("DietFeed", back_populates="feed")


class LibrarySupplement(Base):
    """Library of supplement nutritional values"""

    __tablename__ = "library_supplements"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, index=True)
    manufacturer = Column(String(100))
    category = Column(String(50))  # vitamin, mineral, oil, etc.
    form = Column(String(20))  # powder, pellet, liquid, paste
    serving_size_g = Column(Float)  # Recommended serving size in grams
    description = Column(Text)

    # Energy (per serving)
    de_mcal_per_serving = Column(Float)

    # Protein (per serving)
    crude_protein_g_per_serving = Column(Float)
    lysine_g_per_serving = Column(Float)

    # Major minerals (per serving)
    calcium_g_per_serving = Column(Float)
    phosphorus_g_per_serving = Column(Float)
    magnesium_g_per_serving = Column(Float)
    potassium_g_per_serving = Column(Float)
    sodium_g_per_serving = Column(Float)
    chloride_g_per_serving = Column(Float)

    # Trace minerals (per serving)
    iron_mg_per_serving = Column(Float)
    zinc_mg_per_serving = Column(Float)
    copper_mg_per_serving = Column(Float)
    manganese_mg_per_serving = Column(Float)
    selenium_mg_per_serving = Column(Float)

    # Vitamins (per serving)
    vitamin_a_iu_per_serving = Column(Float)
    vitamin_d_iu_per_serving = Column(Float)
    vitamin_e_iu_per_serving = Column(Float)
    thiamine_mg_per_serving = Column(Float)
    riboflavin_mg_per_serving = Column(Float)

    # Competition restrictions
    doping_flag_bool = Column(Boolean, default=False, nullable=False)  # True if substance may be restricted in competition
    doping_notes = Column(Text)  # Optional notes about competition restrictions

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    diet_supplements = relationship("DietSupplement", back_populates="supplement")


class Diet(Base):
    """Diet plan for a specific horse"""

    __tablename__ = "diets"

    id = Column(Integer, primary_key=True, index=True)
    horse_id = Column(Integer, ForeignKey("horses.id"), nullable=False)
    name = Column(String(100), nullable=False)
    description = Column(Text)
    is_active = Column(Boolean, default=True)

    # Target daily intake goals
    target_de_mcal = Column(Float)
    target_crude_protein_g = Column(Float)

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    horse = relationship("Horse", back_populates="diets")
    diet_forages = relationship(
        "DietForage", back_populates="diet", cascade="all, delete-orphan"
    )
    diet_feeds = relationship(
        "DietFeed", back_populates="diet", cascade="all, delete-orphan"
    )
    diet_supplements = relationship(
        "DietSupplement", back_populates="diet", cascade="all, delete-orphan"
    )


class DietForage(Base):
    """Forage component of a diet"""

    __tablename__ = "diet_forages"

    id = Column(Integer, primary_key=True, index=True)
    diet_id = Column(Integer, ForeignKey("diets.id"), nullable=False)
    forage_id = Column(Integer, ForeignKey("library_forages.id"), nullable=False)
    amount_kg_per_day = Column(Float, nullable=False)

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    diet = relationship("Diet", back_populates="diet_forages")
    forage = relationship("LibraryForage", back_populates="diet_forages")


class DietFeed(Base):
    """Feed component of a diet"""

    __tablename__ = "diet_feeds"

    id = Column(Integer, primary_key=True, index=True)
    diet_id = Column(Integer, ForeignKey("diets.id"), nullable=False)
    feed_id = Column(Integer, ForeignKey("library_feeds.id"), nullable=False)
    amount_kg_per_day = Column(Float, nullable=False)

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    diet = relationship("Diet", back_populates="diet_feeds")
    feed = relationship("LibraryFeed", back_populates="diet_feeds")


class DietSupplement(Base):
    """Supplement component of a diet"""

    __tablename__ = "diet_supplements"

    id = Column(Integer, primary_key=True, index=True)
    diet_id = Column(Integer, ForeignKey("diets.id"), nullable=False)
    supplement_id = Column(
        Integer, ForeignKey("library_supplements.id"), nullable=False
    )
    servings_per_day = Column(Float, nullable=False)

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    diet = relationship("Diet", back_populates="diet_supplements")
    supplement = relationship("LibrarySupplement", back_populates="diet_supplements")


class ShareToken(Base):
    """Share tokens for read-only access to diet results"""

    __tablename__ = "share_tokens"

    id = Column(Integer, primary_key=True, index=True)
    token = Column(String(64), nullable=False, unique=True, index=True)
    horse_id = Column(Integer, ForeignKey("horses.id"), nullable=False)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # Relationships
    horse = relationship("Horse")

```

---

## backend/app/schemas.py

```py
from typing import List, Optional, Literal, Dict, Any
from pydantic import BaseModel, Field
from datetime import datetime
from .schemas_schedule import Schedule

Workload = Literal["maintenance", "light", "moderate", "heavy", "very_heavy"]
Discipline = Literal["jumping", "dressage", "eventing", "endurance", "racing", "general"]

class HorseProfile(BaseModel):
    name: str
    weight_kg: float
    age_years: int
    discipline: Discipline = "general"
    workload_level: Workload = "moderate"
    climate: Literal["hot", "temperate", "cold"] = "temperate"

class ForageItem(BaseModel):
    name: str
    type: str = "grass"
    dm_percent: float = 90.0
    amount_kg_asfed_per_day: float
    de_mcal_per_kg: Optional[float] = None
    crude_protein_percent: Optional[float] = None
    calcium_percent: Optional[float] = None
    phosphorus_percent: Optional[float] = None
    starch_percent: Optional[float] = None
    analysis_json: Optional[Dict[str, Any]] = Field(default_factory=dict)

class FeedItem(ForageItem):
    pass

class SupplementItem(BaseModel):
    supplement_id: int
    name: Optional[str] = None  # For display purposes
    form: str = "powder"
    amount_per_day: float  # g or ml
    unit: Literal["servings", "g", "ml"] = "servings"
    actives_json: Dict[str, Any] = Field(default_factory=dict)

class DietInput(BaseModel):
    forages: List[ForageItem] = []
    feeds: List[FeedItem] = []
    supplements: List[SupplementItem] = []

class RequirementOverrides(BaseModel):
    sweat_mult: Optional[float] = None
    vit_e_iu: Optional[int] = None

class AnalyzeRequest(BaseModel):
    horse_profile: HorseProfile
    diet: DietInput
    schedule: Optional[Schedule] = None
    overrides: Optional[RequirementOverrides] = None

class Requirements(BaseModel):
    de_mcal_per_day: float
    cp_g_per_day: float
    lysine_g_per_day: float
    ca_g_per_day: float
    p_g_per_day: float
    na_g_per_day: float
    k_g_per_day: float
    cl_g_per_day: float
    vit_e_iu_per_day: float

class Intake(BaseModel):
    de_mcal_per_day: float
    cp_g_per_day: float
    lysine_g_per_day: float
    ca_g_per_day: float
    p_g_per_day: float
    na_g_per_day: float
    k_g_per_day: float
    cl_g_per_day: float
    vit_e_iu_per_day: float
    se_mg_per_day: float = 0.0
    vit_a_iu_per_day: float = 0.0
    starch_warnings: List[str] = []
    flagged_supplements: List[str] = []  # Names of supplements with doping_flag_bool=True

class GapExcess(BaseModel):
    nutrient: str
    status: Literal["deficit", "excess", "ok"]
    delta: float

class Recommendation(BaseModel):
    title: str
    impact_estimate: Dict[str, float] = {}
    why: str
    how_to_apply: str
    risk_notes: Optional[str] = None
    discipline_tag: Optional[str] = None
    citations: Optional[str] = None

class AnalyzeResponse(BaseModel):
    requirements: Requirements
    intake: Intake
    gaps_excesses: List[GapExcess]
    recommendations: List[Recommendation]
    education_snippets: List[str] = []

class WhatIfTweaks(BaseModel):
    oil_ml: Optional[float] = None
    alfalfa_kg: Optional[float] = None

class WhatIfRequest(BaseModel):
    horse_profile: HorseProfile
    diet: DietInput
    tweaks: WhatIfTweaks

class WhatIfResponse(BaseModel):
    intake: Intake
    requirements: Requirements
    gaps_excesses: List[GapExcess]

class PlanPDFRequest(BaseModel):
    analyze_response: AnalyzeResponse
    horse_profile: HorseProfile
    diet_input: DietInput

# Forage Lot schemas
class ForageLotBase(BaseModel):
    name: str
    source: Literal["Lab", "Typical", "Label"] = "Typical"
    dm_percent: float
    de_mcal_per_kg: float
    cp_percent: float
    nsc_percent: Optional[float] = None
    ca_percent: float
    p_percent: float
    k_percent: Optional[float] = None
    na_percent: Optional[float] = None
    cl_percent: Optional[float] = None
    notes: Optional[str] = None

class ForageLotCreate(ForageLotBase):
    pass

class ForageLotResponse(ForageLotBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True
        json_encoders = {
            datetime: lambda v: v.isoformat() if v else None
        }

# Library Supplement schemas
class LibrarySupplementBase(BaseModel):
    name: str
    manufacturer: Optional[str] = None
    category: Optional[str] = None
    form: Optional[str] = None
    serving_size_g: Optional[float] = None
    description: Optional[str] = None
    doping_flag_bool: bool = False
    doping_notes: Optional[str] = None

class LibrarySupplementCreate(LibrarySupplementBase):
    pass

class LibrarySupplementResponse(LibrarySupplementBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True
        json_encoders = {
            datetime: lambda v: v.isoformat() if v else None
        }


# Feed sheet schemas
class FeedSheetItem(BaseModel):
    meal: Literal["AM", "Lunch", "PM"]
    item_type: Literal["forage", "feed", "supplement"]
    name: str
    amount_grams: Optional[float] = None
    amount_ml: Optional[float] = None
    scoops: Optional[str] = None  # e.g., "2.5 cups" or "1 scoop"
    notes: Optional[str] = None

class FeedSheetResponse(BaseModel):
    horse_name: str
    created_date: str
    items: List[FeedSheetItem]
    scoop_constants: Dict[str, str]

# Share token schemas
class ShareTokenCreate(BaseModel):
    horse_id: int

class ShareTokenResponse(BaseModel):
    token: str
    share_url: str

class ShareResponse(BaseModel):
    horse_profile: HorseProfile
    analysis_result: AnalyzeResponse
    created_at: datetime
```

---

## backend/app/engine.py

```py
from typing import List, Optional, TYPE_CHECKING
if TYPE_CHECKING:
    from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from .schemas import (
    HorseProfile, DietInput, Requirements, Intake, GapExcess, Recommendation, RequirementOverrides
)
from .requirements import get_discipline_presets
from .schemas_schedule import Schedule
from .constants import (
    DEFAULT_DM, LysineFracOfCP, OIL_MCAL_PER_KG, ML_TO_G_OIL,
    SAFE_GRAIN_MEAL_FRACTION_BW, STARCH_LIMIT_G_PER_KG_BW
)

def _mbw(weight_kg: float) -> float:
    return (weight_kg / 500.0) ** 0.75

def estimate_requirements(horse: HorseProfile, overrides: Optional[RequirementOverrides] = None) -> Requirements:
    base_de = 16.7 * _mbw(horse.weight_kg)
    mult = {"maintenance":1.0,"light":1.2,"moderate":1.4,"heavy":1.6,"very_heavy":1.8}[horse.workload_level]
    de = base_de * mult

    base_cp = 630.0 * _mbw(horse.weight_kg)
    cp = base_cp * (1.0 + (mult - 1.0) * 0.5)
    lys = cp * LysineFracOfCP

    weight_scale = horse.weight_kg / 500.0
    ca = 40.0 * weight_scale
    p  = 29.0 * weight_scale
    na = 30.0 * weight_scale
    k  = 50.0 * weight_scale
    cl = 45.0 * weight_scale

    # Get discipline presets
    presets = get_discipline_presets()
    
    # Calculate sweat multiplier with discipline adjustments
    base_sweat_mult = presets["base_sweat_multipliers"][horse.workload_level]
    
    # Apply discipline-specific adjustment if discipline is set
    if horse.discipline and horse.discipline in presets["discipline_adjustments"]:
        discipline_adj = presets["discipline_adjustments"][horse.discipline]["sweat_mult_adjustment"]
        sweat_mult = base_sweat_mult * discipline_adj
    else:
        sweat_mult = base_sweat_mult
    
    # Apply hot climate multiplier
    if horse.climate == "hot":
        sweat_mult *= presets["hot_climate_multiplier"]
    
    # Apply override if provided (overrides take precedence)
    if overrides and overrides.sweat_mult is not None:
        sweat_mult = overrides.sweat_mult
    
    na *= sweat_mult; k *= sweat_mult; cl *= sweat_mult

    # Calculate vitamin E with discipline adjustments
    base_vit_e = presets["base_vitamin_e_targets"][horse.workload_level]
    
    # Apply discipline-specific adjustment if discipline is set
    if horse.discipline and horse.discipline in presets["discipline_adjustments"]:
        discipline_adj = presets["discipline_adjustments"][horse.discipline]["vit_e_adjustment"]
        vit_e = int(base_vit_e * discipline_adj)
    else:
        vit_e = base_vit_e
    
    # Apply override if provided (overrides take precedence)
    if overrides and overrides.vit_e_iu is not None:
        vit_e = overrides.vit_e_iu

    return Requirements(
        de_mcal_per_day=de,
        cp_g_per_day=cp,
        lysine_g_per_day=lys,
        ca_g_per_day=ca,
        p_g_per_day=p,
        na_g_per_day=na,
        k_g_per_day=k,
        cl_g_per_day=cl,
        vit_e_iu_per_day=vit_e
    )

def analyze_intake(diet: DietInput, horse_weight_kg: float, db: "Session" = None) -> Intake:
    de = cp = lys = ca = p = na = k = cl = vit_e = se = vit_a = 0.0
    starch_warnings: List[str] = []
    flagged_supplements: List[str] = []

    for comp in [*diet.forages, *diet.feeds]:
        # Check if component uses specific lot analysis
        lot_values = None
        if hasattr(comp, 'analysis_json') and comp.analysis_json and db:
            lot_id = comp.analysis_json.get("lot_id")
            if lot_id:
                from .models import ForageLot
                lot = db.query(ForageLot).filter(ForageLot.id == lot_id).first()
                if lot:
                    lot_values = {
                        'dm_percent': lot.dm_percent,
                        'de_mcal_per_kg': lot.de_mcal_per_kg,
                        'crude_protein_percent': lot.cp_percent,
                        'calcium_percent': lot.ca_percent,
                        'phosphorus_percent': lot.p_percent,
                        'potassium_percent': lot.k_percent,
                        'sodium_percent': lot.na_percent,
                        'chloride_percent': lot.cl_percent
                    }
        
        # Use lot values if available, otherwise use component defaults
        if lot_values:
            dm_pct = lot_values['dm_percent']
            de_mcal_per_kg = lot_values['de_mcal_per_kg']
            cp_pct = lot_values['crude_protein_percent']
            ca_pct = lot_values['calcium_percent']
            p_pct = lot_values['phosphorus_percent']
            k_pct = lot_values.get('potassium_percent')
            na_pct = lot_values.get('sodium_percent')
            cl_pct = lot_values.get('chloride_percent')
        else:
            dm_pct = comp.dm_percent if comp.dm_percent else 90.0
            de_mcal_per_kg = comp.de_mcal_per_kg
            cp_pct = comp.crude_protein_percent
            ca_pct = comp.calcium_percent
            p_pct = comp.phosphorus_percent
            k_pct = getattr(comp, 'potassium_percent', None)
            na_pct = getattr(comp, 'sodium_percent', None)
            cl_pct = getattr(comp, 'chloride_percent', None)
        
        dm_kg = comp.amount_kg_asfed_per_day * (dm_pct / 100.0)
        
        if de_mcal_per_kg:
            de += dm_kg * de_mcal_per_kg
        if cp_pct:
            cp_comp_g = dm_kg * (cp_pct / 100.0) * 1000.0
            cp += cp_comp_g
            lys += cp_comp_g * LysineFracOfCP
        if ca_pct:
            ca += dm_kg * (ca_pct / 100.0) * 1000.0
        if p_pct:
            p += dm_kg * (p_pct / 100.0) * 1000.0
        if k_pct:
            k += dm_kg * (k_pct / 100.0) * 1000.0
        if na_pct:
            na += dm_kg * (na_pct / 100.0) * 1000.0
        if cl_pct:
            cl += dm_kg * (cl_pct / 100.0) * 1000.0

        if comp.starch_percent:
            starch_g = comp.amount_kg_asfed_per_day * (comp.starch_percent / 100.0) * 1000.0
            per_meal = starch_g / 2.0
            if per_meal > STARCH_LIMIT_G_PER_KG_BW * horse_weight_kg:
                starch_warnings.append(f"{comp.name}: estimated per-meal starch {per_meal:.0f} g exceeds {STARCH_LIMIT_G_PER_KG_BW} g/kg BW")

    # Check for competition restrictions - batch lookup all supplement IDs
    if db and diet.supplements:
        from .models import LibrarySupplement
        # Get all supplement IDs at once
        supplement_ids = [s.supplement_id for s in diet.supplements if hasattr(s, 'supplement_id')]
        if supplement_ids:
            # Batch query for all supplements to avoid N queries
            flagged_records = db.query(LibrarySupplement).filter(
                LibrarySupplement.id.in_(supplement_ids),
                LibrarySupplement.doping_flag_bool == True
            ).all()
            flagged_names_by_id = {record.id: record.name for record in flagged_records}
            # Add flagged supplement names to the list
            for s in diet.supplements:
                if hasattr(s, 'supplement_id') and s.supplement_id in flagged_names_by_id:
                    flagged_supplements.append(flagged_names_by_id[s.supplement_id])

    for s in diet.supplements:
        
        a = s.actives_json or {}
        if "vitE_IU" in a:
            vit_e += float(a["vitE_IU"])
        if "NaCl_g" in a:
            nacl = float(a["NaCl_g"])
            na += nacl * 0.393
            cl += nacl * 0.607
        if "oil_ml" in a:
            oil_ml = float(a["oil_ml"])
            de += (oil_ml * ML_TO_G_OIL / 1000.0) * OIL_MCAL_PER_KG
        if "Se_mg" in a:
            se += float(a["Se_mg"])
        if "vitA_IU" in a:
            vit_a += float(a["vitA_IU"])

    return Intake(
        de_mcal_per_day=de, cp_g_per_day=cp, lysine_g_per_day=lys,
        ca_g_per_day=ca, p_g_per_day=p, na_g_per_day=na, k_g_per_day=k, cl_g_per_day=cl,
        vit_e_iu_per_day=vit_e, se_mg_per_day=se, vit_a_iu_per_day=vit_a, 
        starch_warnings=starch_warnings, flagged_supplements=flagged_supplements
    )

def compare(intake: Intake, req: Requirements) -> List[GapExcess]:
    pairs = [
        ("DE", intake.de_mcal_per_day - req.de_mcal_per_day),
        ("CP", intake.cp_g_per_day - req.cp_g_per_day),
        ("Lysine", intake.lysine_g_per_day - req.lysine_g_per_day),
        ("Calcium", intake.ca_g_per_day - req.ca_g_per_day),
        ("Phosphorus", intake.p_g_per_day - req.p_g_per_day),
        ("Sodium", intake.na_g_per_day - req.na_g_per_day),
        ("Potassium", intake.k_g_per_day - req.k_g_per_day),
        ("Chloride", intake.cl_g_per_day - req.cl_g_per_day),
        ("Vitamin E", intake.vit_e_iu_per_day - req.vit_e_iu_per_day),
    ]
    out: List[GapExcess] = []
    for n, d in pairs:
        status = "ok"
        if d < -1e-6: status = "deficit"
        elif d > 1e-6: status = "excess"
        out.append(GapExcess(nutrient=n, status=status, delta=d))
    return out

def recommend(intake: Intake, req: Requirements, horse: HorseProfile, diet: DietInput, schedule: Optional[Schedule] = None) -> List[Recommendation]:
    recs: List[Recommendation] = []

    de_gap = req.de_mcal_per_day - intake.de_mcal_per_day
    if de_gap > 0.5:
        recs.append(Recommendation(
            title="Increase energy safely (forage first, then fat)",
            impact_estimate={"DE_Mcal_per_day": de_gap},
            why="Current DE intake is below requirement for the workload.",
            how_to_apply="Offer more hay up to ~2–2.5% BW as-fed; add 120–240 ml/day oil over 1–2 weeks if needed.",
            risk_notes="Introduce fat gradually; ensure Vit E ~800–1200 IU/day.",
            discipline_tag=horse.discipline,
            citations="High-fat diets spare glycogen; reduce heat."
        ))

    # Removed duplicate salt recommendation - handled by Daily Salt Baseline below

    if intake.vit_e_iu_per_day < req.vit_e_iu_per_day:
        recs.append(Recommendation(
            title="Add Vitamin E for muscle recovery",
            impact_estimate={"vitE_IU_per_day": req.vit_e_iu_per_day - intake.vit_e_iu_per_day},
            why="Antioxidant support for working muscles.",
            how_to_apply="Top-dress 800–1200 IU/day natural Vitamin E; more if no pasture."
        ))

    if intake.lysine_g_per_day < req.lysine_g_per_day:
        recs.append(Recommendation(
            title="Boost essential amino acids (lysine)",
            impact_estimate={"lysine_g_per_day": req.lysine_g_per_day - intake.lysine_g_per_day},
            why="Supports topline and muscle repair.",
            how_to_apply="Add 1–2 kg/day alfalfa or 0.1–0.2 kg/day protein balancer."
        ))

    for w in intake.starch_warnings:
        recs.append(Recommendation(
            title="Reduce per-meal starch load",
            impact_estimate={},
            why=w,
            how_to_apply="Split into smaller meals; replace some starch with fat/fiber; avoid large grain <4h pre-work."
        ))

    # Salt & Electrolyte baseline recommendations - always evaluate before returning
    if intake.na_g_per_day < req.na_g_per_day or horse.workload_level in ["moderate", "heavy", "very_heavy"]:
        recs.append(Recommendation(
            title="Daily Salt Baseline",
            impact_estimate={"Na_g_per_day": max(0, req.na_g_per_day - intake.na_g_per_day)},
            why="Working horses need consistent salt supplementation for sweat replacement and water balance.",
            how_to_apply="Top-dress 28–56 g NaCl/day (2–4 Tbsp) in heavy/hot work; free-choice water.",
            discipline_tag=horse.discipline
        ))

    # Add electrolyte plan if schedule exists with work blocks
    if schedule and schedule.work_blocks:
        recs.append(Recommendation(
            title="Electrolyte plan for work days",
            impact_estimate={},
            why="Targeted electrolyte support around intense exercise prevents dehydration and maintains performance.",
            how_to_apply="Dose electrolyte night before & morning of intense work; small doses after. Never make electrolyte the only water.",
            discipline_tag=horse.discipline
        ))

    return recs

def check_timing(diet: DietInput, schedule: Optional[Schedule], bw_kg: float) -> List[str]:
    """Check for timing conflicts between grain meals and work blocks"""
    warnings: List[str] = []
    
    if not schedule or not schedule.work_blocks or not schedule.meals:
        return warnings
    
    # Find meals that contain grain (feeds with starch > 0 or any non-forage feed)
    grain_meals = []
    for meal in schedule.meals:
        has_grain = False
        
        # Check if any feeds in the diet contain grain
        for feed in diet.feeds:
            # Assume grain if starch_percent > 0 or if type is not "forage"
            is_grain = False
            if hasattr(feed, 'starch_percent') and feed.starch_percent and feed.starch_percent > 0:
                is_grain = True
            elif not hasattr(feed, 'type') or feed.type != "forage":
                is_grain = True
            
            if is_grain:
                has_grain = True
                break
        
        if has_grain:
            grain_meals.append(meal)
    
    if not grain_meals:
        return warnings
    
    # Check each work block against grain meals
    for work_time_str in schedule.work_blocks:
        try:
            work_hour, work_min = map(int, work_time_str.split(':'))
            work_time = datetime(2024, 1, 1, work_hour, work_min)
            
            for meal in grain_meals:
                meal_hour, meal_min = map(int, meal.time_24h.split(':'))
                meal_time = datetime(2024, 1, 1, meal_hour, meal_min)
                
                # Calculate time difference (work time - meal time)
                time_diff = work_time - meal_time
                
                # Handle day boundary crossover
                if time_diff.total_seconds() < 0:
                    time_diff = timedelta(days=1) + time_diff
                
                hours_diff = time_diff.total_seconds() / 3600
                
                # Warn if work occurs within 4 hours after grain meal
                if 0 < hours_diff < 4:
                    warnings.append(
                        f"Work at {work_time_str} occurs {hours_diff:.1f}h after grain; avoid grain <4h pre-work."
                    )
                    
        except (ValueError, IndexError):
            # Skip malformed time strings
            continue
    
    return warnings
```

---

## backend/app/safety.py

```py
"""
Upper Limit (UL) safety checks for equine nutrition.

Implements professional safety monitoring for vitamins and minerals
that can be toxic at high levels.
"""

from typing import List
from .schemas import Intake, HorseProfile


def ul_warnings(intake: Intake, horse: HorseProfile) -> List[str]:
    """
    Check for Upper Limit violations in the diet.
    
    Returns list of warning messages for nutrients exceeding safe upper limits.
    Based on NRC and veterinary toxicology guidelines for equines.
    
    Args:
        intake: Current nutrient intake values
        horse: Horse profile for weight-based scaling
        
    Returns:
        List of warning strings for UL violations
    """
    warnings = []
    
    # Selenium Upper Limit: ~5 mg/day for adult horses
    # Chronic selenium toxicity occurs above this level
    SELENIUM_UL_MG = 5.0
    
    if hasattr(intake, 'se_mg_per_day') and intake.se_mg_per_day > SELENIUM_UL_MG:
        excess_mg = intake.se_mg_per_day - SELENIUM_UL_MG
        warnings.append(
            f"Selenium intake ({intake.se_mg_per_day:.1f} mg/day) exceeds safe upper limit "
            f"of {SELENIUM_UL_MG} mg/day by {excess_mg:.1f} mg. Risk of chronic selenosis, "
            f"hair loss, and hoof problems."
        )
    
    # Vitamin A Upper Limit: ~100,000 IU/day for 500 kg horse (scale by body weight)
    # Hypervitaminosis A causes bone problems and poor coat
    BASE_VIT_A_UL_IU = 100000  # For 500 kg horse
    BASE_WEIGHT_KG = 500
    
    scaled_vit_a_ul = BASE_VIT_A_UL_IU * (horse.weight_kg / BASE_WEIGHT_KG)
    
    if hasattr(intake, 'vit_a_iu_per_day') and intake.vit_a_iu_per_day > scaled_vit_a_ul:
        excess_iu = intake.vit_a_iu_per_day - scaled_vit_a_ul
        warnings.append(
            f"Vitamin A intake ({intake.vit_a_iu_per_day:,.0f} IU/day) exceeds safe upper limit "
            f"of {scaled_vit_a_ul:,.0f} IU/day for {horse.weight_kg:.0f} kg horse by {excess_iu:,.0f} IU. "
            f"Risk of bone abnormalities and poor hair coat."
        )
    
    return warnings
```

---

## backend/app/db.py

```py
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

# Database URL - using SQLite for development
DATABASE_URL = "sqlite:///./equifuel_pro.db"

# Create SQLAlchemy engine
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})

# Create SessionLocal class
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Create Base class for declarative models
Base = declarative_base()


# Dependency function to get database session
def get_db():
    """Get database session for dependency injection"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

```

---

## backend/app/requirements.py

```py
from typing import Dict, Any

def get_discipline_presets() -> Dict[str, Any]:
    """Return discipline and workload multipliers used by the engine"""
    
    # Base multipliers by workload
    base_de_multipliers = {
        "maintenance": 1.0,
        "light": 1.2,
        "moderate": 1.4,
        "heavy": 1.6,
        "very_heavy": 1.8
    }
    
    base_sweat_multipliers = {
        "maintenance": 1.0,
        "light": 1.1,
        "moderate": 1.2,
        "heavy": 1.4,
        "very_heavy": 1.6
    }
    
    base_vitamin_e_targets = {
        "maintenance": 600,
        "light": 700,
        "moderate": 800,
        "heavy": 1200,
        "very_heavy": 1600
    }
    
    # Discipline-specific adjustments
    discipline_adjustments = {
        "jumping": {
            "sweat_mult_adjustment": 1.1,  # 10% higher sweat due to intense bursts
            "vit_e_adjustment": 1.2,       # 20% higher vit E for muscle recovery
            "description": "Show jumping requires explosive power and quick recovery"
        },
        "dressage": {
            "sweat_mult_adjustment": 0.9,  # 10% lower sweat (more controlled movement)
            "vit_e_adjustment": 1.0,       # Standard vit E requirements
            "description": "Dressage emphasizes precision and sustained collection"
        },
        "eventing": {
            "sweat_mult_adjustment": 1.2,  # 20% higher sweat (cross-country phase)
            "vit_e_adjustment": 1.3,       # 30% higher vit E (multi-phase demands)
            "description": "Eventing combines all disciplines with endurance demands"
        },
        "endurance": {
            "sweat_mult_adjustment": 1.4,  # 40% higher sweat (long duration)
            "vit_e_adjustment": 1.1,       # 10% higher vit E for sustained effort
            "description": "Endurance requires sustained effort over long distances"
        },
        "racing": {
            "sweat_mult_adjustment": 1.3,  # 30% higher sweat (high intensity)
            "vit_e_adjustment": 1.4,       # 40% higher vit E (intense anaerobic work)
            "description": "Racing demands maximum speed and power output"
        },
        "general": {
            "sweat_mult_adjustment": 1.0,  # No adjustment
            "vit_e_adjustment": 1.0,       # No adjustment
            "description": "General riding with standard requirements"
        }
    }
    
    # Climate multiplier for hot conditions
    hot_climate_multiplier = 1.15
    
    return {
        "base_de_multipliers": base_de_multipliers,
        "base_sweat_multipliers": base_sweat_multipliers,
        "base_vitamin_e_targets": base_vitamin_e_targets,
        "discipline_adjustments": discipline_adjustments,
        "hot_climate_multiplier": hot_climate_multiplier,
        "notes": {
            "de_multipliers": "Applied to base DE requirement (16.7 * MBW^0.75)",
            "sweat_multipliers": "Applied to Na, K, Cl requirements; discipline adjustments applied first, then hot climate multiplier",
            "vitamin_e_targets": "Daily vitamin E requirement in IU; discipline adjustments applied to base workload targets",
            "discipline_adjustments": "Multipliers applied to base workload values based on discipline-specific demands"
        }
    }
```

---

## backend/tests/test_main.py

```py
from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_check():
    """Test the health check endpoint"""
    response = client.get("/healthz")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_root_endpoint():
    """Test the root endpoint"""
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "Welcome to EquiFuel Pro API"}

```

---

## backend/tests/test_engine.py

```py
"""
Tests for equine nutrition calculation engine

Tests core nutrition functions with realistic horse profiles
from different disciplines (jumping, endurance, dressage).
"""

import pytest

from app.engine import (
    DetailedIntake,
    DetailedRequirements,
    DietComponent,
    DietInput,
    HorseProfile,
    analyze_intake,
    compare,
    estimate_requirements,
    recommend,
)


@pytest.fixture
def jumper_horse():
    """500kg warmblood jumper in heavy work"""
    return HorseProfile(
        id=1,
        name="Thunder",
        weight_kg=500.0,
        age_years=8.0,
        activity_level="heavy",
        life_stage="mature",
        body_condition_score=5.5,
        discipline="jumping",
        climate="temperate",
        pasture_access=True,
    )


@pytest.fixture
def endurance_horse():
    """450kg Arabian in heavy endurance work"""
    return HorseProfile(
        id=2,
        name="Desert Wind",
        weight_kg=450.0,
        age_years=10.0,
        activity_level="heavy",
        life_stage="mature",
        body_condition_score=5.0,
        discipline="endurance",
        climate="hot",
        pasture_access=False,
    )


@pytest.fixture
def dressage_horse():
    """550kg warmblood in moderate dressage training"""
    return HorseProfile(
        id=3,
        name="Elegance",
        weight_kg=550.0,
        age_years=12.0,
        activity_level="moderate",
        life_stage="mature",
        body_condition_score=6.0,
        discipline="dressage",
        climate="temperate",
        pasture_access=True,
    )


@pytest.fixture
def basic_diet():
    """Basic hay and grain diet"""
    return DietInput(
        forages=[
            DietComponent(
                name="Timothy Hay",
                amount_kg=8.0,
                dry_matter_percent=90.0,
                de_mcal_per_kg=2.0,
                crude_protein_percent=8.0,
                calcium_percent=0.4,
                phosphorus_percent=0.2,
            )
        ],
        feeds=[
            DietComponent(
                name="Sweet Feed",
                amount_kg=2.0,
                dry_matter_percent=90.0,
                de_mcal_per_kg=3.2,
                crude_protein_percent=12.0,
                starch_percent=25.0,
                calcium_percent=0.8,
                phosphorus_percent=0.6,
            )
        ],
        supplements=[],
        oils_ml_per_day=100.0,
        salt_g_per_day=30.0,
        meals_per_day=3,
    )


@pytest.fixture
def deficient_diet():
    """Diet with multiple deficiencies for testing recommendations"""
    return DietInput(
        forages=[
            DietComponent(
                name="Poor Quality Hay",
                amount_kg=6.0,
                dry_matter_percent=85.0,
                de_mcal_per_kg=1.8,
                crude_protein_percent=6.0,
                calcium_percent=0.3,
                phosphorus_percent=0.15,
            )
        ],
        feeds=[],
        supplements=[],
        oils_ml_per_day=0.0,
        salt_g_per_day=10.0,
        meals_per_day=2,
    )


class TestEstimateRequirements:
    """Test requirement calculations for different horse profiles"""

    def test_jumper_requirements(self, jumper_horse):
        """Test requirement calculation for heavy work jumper"""
        reqs = estimate_requirements(jumper_horse)

        # Energy should be scaled for heavy work (1.6x multiplier)
        expected_base_de = 16.7 * ((500 / 500) ** 0.75)  # 16.7 Mcal base
        expected_de = expected_base_de * 1.6  # 26.72 Mcal

        assert isinstance(reqs, DetailedRequirements)
        assert reqs.horse_id == 1
        assert abs(reqs.total_de_mcal - expected_de) < 0.1

        # Heavy work protein should be elevated
        assert reqs.total_crude_protein_g > 800
        assert reqs.total_crude_protein_g < 1100

        # Lysine should be ~4.3% of protein
        expected_lysine = reqs.total_crude_protein_g * 0.043
        assert abs(reqs.lysine_g - expected_lysine) < 1.0

        # Heavy work vitamin E should be high
        assert reqs.vitamin_e_iu >= 1200

        # Should have jumping-specific discipline hints
        assert "ulcer_risk" in reqs.discipline_hints
        assert "joint_support" in reqs.discipline_hints

    def test_endurance_hot_climate(self, endurance_horse):
        """Test requirement calculation for endurance horse in hot climate"""
        reqs = estimate_requirements(endurance_horse)

        # Should scale for 450kg body weight
        expected_base_de = 16.7 * ((450 / 500) ** 0.75)
        expected_de = expected_base_de * 1.6  # heavy work multiplier

        assert abs(reqs.total_de_mcal - expected_de) < 0.5

        # Hot climate should increase electrolyte requirements
        base_sodium = (
            30 * (450 / 500) * 1.3 * 1.15
        )  # BW scale, work scale, climate bonus
        assert reqs.sodium_g > base_sodium * 0.9  # Allow some tolerance

        # No pasture access should increase vitamin E
        assert reqs.vitamin_e_iu >= int(1200 * 1.2)  # +20% for no pasture

        # Should have endurance-specific discipline hints
        assert "fat_adaptation" in reqs.discipline_hints
        assert "electrolyte_plan" in reqs.discipline_hints

    def test_dressage_moderate_work(self, dressage_horse):
        """Test requirement calculation for moderate work dressage horse"""
        reqs = estimate_requirements(dressage_horse)

        # Moderate work multiplier (1.4x)
        expected_base_de = 16.7 * ((550 / 500) ** 0.75)
        expected_de = expected_base_de * 1.4

        assert abs(reqs.total_de_mcal - expected_de) < 0.5

        # Moderate work vitamin E (no pasture bonus since pasture_access=True)
        assert reqs.vitamin_e_iu == 800  # Base requirement for moderate work

        # Should have dressage-specific discipline hints
        assert "starch_tolerance" in reqs.discipline_hints
        assert "amino_acids" in reqs.discipline_hints


class TestAnalyzeIntake:
    """Test intake analysis and safety checking"""

    def test_basic_diet_analysis(self, basic_diet, jumper_horse):
        """Test analysis of basic hay and grain diet"""
        intake = analyze_intake(basic_diet, jumper_horse.weight_kg)

        # Should calculate dry matter correctly
        expected_dm = (8.0 * 0.9) + (2.0 * 0.9)  # hay + grain DM
        assert abs(intake.total_dry_matter_kg - expected_dm) < 0.1

        # Should calculate energy from all sources
        hay_de = 7.2 * 2.0  # 7.2 kg DM hay * 2.0 Mcal/kg
        grain_de = 1.8 * 3.2  # 1.8 kg DM grain * 3.2 Mcal/kg
        oil_de = (100 * 0.92 / 1000) * 8.8  # oil contribution
        expected_de = hay_de + grain_de + oil_de

        assert abs(intake.total_de_mcal - expected_de) < 0.5

        # Should calculate protein
        hay_cp = 7.2 * 0.08 * 1000  # g protein from hay
        grain_cp = 1.8 * 0.12 * 1000  # g protein from grain
        expected_cp = hay_cp + grain_cp

        assert abs(intake.total_crude_protein_g - expected_cp) < 10

        # Should have no starch warnings for this reasonable diet
        assert len(intake.starch_load_warnings) == 0

    def test_starch_load_warnings(self, jumper_horse):
        """Test starch load warning system"""
        high_starch_diet = DietInput(
            forages=[],
            feeds=[
                DietComponent(
                    name="High Starch Feed",
                    amount_kg=6.0,  # 3kg per meal = 0.6% BW per meal (too high)
                    dry_matter_percent=90.0,
                    de_mcal_per_kg=3.5,
                    crude_protein_percent=14.0,
                    starch_percent=45.0,  # Very high starch
                )
            ],
            supplements=[],
            meals_per_day=2,
        )

        intake = analyze_intake(high_starch_diet, jumper_horse.weight_kg)

        # Should flag both meal size and starch load
        assert len(intake.starch_load_warnings) >= 1
        assert any("Meal size" in warning for warning in intake.starch_load_warnings)


class TestCompare:
    """Test nutrient gap analysis"""

    def test_gap_analysis(self, jumper_horse, deficient_diet):
        """Test identification of nutritional gaps"""
        reqs = estimate_requirements(jumper_horse)
        intake = analyze_intake(deficient_diet, jumper_horse.weight_kg)
        gaps = compare(intake, reqs)

        # Should identify energy deficiency
        energy_gap = next(g for g in gaps if g.nutrient_name == "DE Energy")
        assert energy_gap.severity in ["deficient", "marginal"]
        assert energy_gap.delta > 0  # positive delta = deficit

        # Should identify protein deficiency
        protein_gap = next(g for g in gaps if g.nutrient_name == "Crude Protein")
        assert protein_gap.severity in ["deficient", "marginal"]

        # Should identify vitamin E deficiency (no supplements in deficient diet)
        vit_e_gap = next(g for g in gaps if g.nutrient_name == "Vitamin E")
        assert vit_e_gap.severity in ["deficient", "marginal"]


class TestRecommend:
    """Test recommendation generation"""

    def test_energy_deficit_recommendations(self, jumper_horse, deficient_diet):
        """Test recommendations for energy-deficient diet"""
        reqs = estimate_requirements(jumper_horse)
        intake = analyze_intake(deficient_diet, jumper_horse.weight_kg)
        recommendations = recommend(intake, reqs, jumper_horse, deficient_diet)

        # Should recommend addressing energy deficit first (priority 1)
        energy_rec = next(
            (r for r in recommendations if "Energy Deficit" in r.title), None
        )
        assert energy_rec is not None
        assert "forage" in energy_rec.how_to_apply.lower()
        assert "oil" in energy_rec.how_to_apply.lower()

        # Should have discipline-specific recommendation for jumping
        # Look for the specific jumping recommendation (not energy deficit)
        jumping_specific = next(
            (
                r
                for r in recommendations
                if r.discipline_tag == "jumping" and "Jumping/Eventing" in r.title
            ),
            None,
        )
        assert jumping_specific is not None
        assert (
            "msm" in jumping_specific.how_to_apply.lower()
            or "joint" in jumping_specific.how_to_apply.lower()
            or "ulcer" in jumping_specific.why.lower()
        )

    def test_endurance_specific_recommendations(self, endurance_horse, basic_diet):
        """Test endurance-specific recommendations"""
        reqs = estimate_requirements(endurance_horse)
        intake = analyze_intake(basic_diet, endurance_horse.weight_kg)
        recommendations = recommend(intake, reqs, endurance_horse, basic_diet)

        # Should have endurance-specific fat adaptation recommendation
        endurance_recs = [r for r in recommendations if r.discipline_tag == "endurance"]
        assert len(endurance_recs) > 0
        fat_rec = endurance_recs[0]
        assert (
            "fat" in fat_rec.title.lower()
            or "fat" in fat_rec.how_to_apply.lower()
            or "oil" in fat_rec.how_to_apply.lower()
            or "endurance" in fat_rec.title.lower()
        )

    def test_dressage_specific_recommendations(self, dressage_horse, basic_diet):
        """Test dressage-specific recommendations"""
        reqs = estimate_requirements(dressage_horse)
        intake = analyze_intake(basic_diet, dressage_horse.weight_kg)
        recommendations = recommend(intake, reqs, dressage_horse, basic_diet)

        # Should have dressage-specific recommendation
        # Look for the specific dressage recommendation (not energy deficit)
        dressage_specific = next(
            (
                r
                for r in recommendations
                if r.discipline_tag == "dressage" and "Dressage-Specific" in r.title
            ),
            None,
        )
        assert dressage_specific is not None
        assert (
            "starch" in dressage_specific.how_to_apply.lower()
            or "amino acid" in dressage_specific.how_to_apply.lower()
        )

    def test_calcium_phosphorus_ratio_fix(self, jumper_horse):
        """Test Ca:P ratio correction recommendations"""
        # Diet with poor Ca:P ratio (too much phosphorus)
        imbalanced_diet = DietInput(
            forages=[
                DietComponent(
                    name="High P Hay",
                    amount_kg=8.0,
                    dry_matter_percent=90.0,
                    de_mcal_per_kg=2.2,
                    crude_protein_percent=10.0,
                    calcium_percent=0.3,  # Low calcium
                    phosphorus_percent=0.8,  # High phosphorus - bad ratio
                )
            ],
            feeds=[],
            supplements=[],
            meals_per_day=2,
        )

        reqs = estimate_requirements(jumper_horse)
        intake = analyze_intake(imbalanced_diet, jumper_horse.weight_kg)
        recommendations = recommend(intake, reqs, jumper_horse, imbalanced_diet)

        # Should recommend Ca:P ratio correction
        ca_p_rec = next((r for r in recommendations if "Ca:P Ratio" in r.title), None)
        assert ca_p_rec is not None
        assert "1.5-2.0:1" in ca_p_rec.title
        assert (
            "alfalfa" in ca_p_rec.how_to_apply.lower()
            or "limestone" in ca_p_rec.how_to_apply.lower()
        )


class TestIntegration:
    """Integration tests for complete nutrition analysis workflow"""

    def test_complete_analysis_workflow(self, jumper_horse, basic_diet):
        """Test complete workflow from horse profile to recommendations"""
        # Full analysis pipeline
        reqs = estimate_requirements(jumper_horse)
        intake = analyze_intake(basic_diet, jumper_horse.weight_kg)
        gaps = compare(intake, reqs)
        recommendations = recommend(intake, reqs, jumper_horse, basic_diet)

        # Verify all components work together
        assert isinstance(reqs, DetailedRequirements)
        assert isinstance(intake, DetailedIntake)
        assert len(gaps) == 10  # Should analyze all 10 nutrients
        assert len(recommendations) > 0

        # Should have recommendations for a jumping horse
        jumping_recs = [r for r in recommendations if r.discipline_tag == "jumping"]
        assert len(jumping_recs) > 0

        # All recommendations should have required fields
        for rec in recommendations:
            assert rec.title
            assert rec.impact_estimate
            assert rec.why
            assert rec.how_to_apply
            assert rec.risk_notes
            assert rec.citations

```

---

## backend/tests/test_api.py

```py
"""
Tests for API endpoints

Comprehensive tests covering all API endpoints including validation,
error handling, and integration with the nutrition analysis engine.
"""

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.db import Base, get_db
from app.main import app
from app.seeds import seed_all_library_data

# Test database setup
SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def override_get_db():
    """Override database dependency for testing"""
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()


app.dependency_overrides[get_db] = override_get_db


@pytest.fixture(scope="module")
def setup_test_db():
    """Create test database and seed with data"""
    Base.metadata.create_all(bind=engine)

    # Seed test data
    db = TestingSessionLocal()
    try:
        seed_all_library_data(db)
    finally:
        db.close()

    yield

    # Cleanup
    Base.metadata.drop_all(bind=engine)


@pytest.fixture
def client():
    """Test client fixture"""
    return TestClient(app)


class TestHealthEndpoint:
    """Test health check endpoint"""

    def test_health_check(self, client: TestClient, setup_test_db):
        """Test health check returns proper status"""
        response = client.get("/healthz")
        assert response.status_code == 200

        data = response.json()
        assert data["status"] == "healthy"
        assert data["database_connected"] is True
        assert "library_items_count" in data
        assert data["library_items_count"]["forages"] > 0
        assert data["library_items_count"]["feeds"] > 0
        assert data["library_items_count"]["supplements"] > 0


class TestLibraryEndpoints:
    """Test library search and add endpoints"""

    def test_search_forages_basic(self, client: TestClient, setup_test_db):
        """Test basic forage search"""
        response = client.get("/api/library/forages")
        assert response.status_code == 200

        data = response.json()
        assert "items" in data
        assert "total_count" in data
        assert data["total_count"] > 0
        assert len(data["items"]) > 0

        # Check first item has expected fields
        item = data["items"][0]
        assert "name" in item
        assert "dry_matter_percent" in item

    def test_search_forages_with_filter(self, client: TestClient, setup_test_db):
        """Test forage search with search filter"""
        response = client.get("/api/library/forages?search=timothy")
        assert response.status_code == 200

        data = response.json()
        assert len(data["items"]) >= 1
        # Should find Timothy hay
        found_timothy = any("timothy" in item["name"].lower() for item in data["items"])
        assert found_timothy

    def test_search_feeds_basic(self, client: TestClient, setup_test_db):
        """Test basic feed search"""
        response = client.get("/api/library/feeds")
        assert response.status_code == 200

        data = response.json()
        assert data["total_count"] > 0
        assert len(data["items"]) > 0

    def test_search_supplements_basic(self, client: TestClient, setup_test_db):
        """Test basic supplement search"""
        response = client.get("/api/library/supplements")
        assert response.status_code == 200

        data = response.json()
        assert data["total_count"] > 0
        assert len(data["items"]) > 0

    def test_pagination(self, client: TestClient, setup_test_db):
        """Test pagination parameters"""
        # Test page size limit
        response = client.get("/api/library/forages?per_page=2")
        assert response.status_code == 200

        data = response.json()
        assert len(data["items"]) <= 2
        assert data["per_page"] == 2

    def test_add_custom_forage(self, client: TestClient, setup_test_db):
        """Test adding custom forage"""
        forage_data = {
            "name": "Test Custom Hay",
            "category": "hay",
            "description": "Test forage for API testing",
            "dry_matter_percent": 88.0,
            "de_mcal_per_kg": 1.9,
            "crude_protein_percent": 8.0,
            "calcium_percent": 0.35,
            "phosphorus_percent": 0.20,
        }

        response = client.post("/api/library/forages", json=forage_data)
        assert response.status_code == 200

        data = response.json()
        assert data["name"] == forage_data["name"]
        assert data["dry_matter_percent"] == forage_data["dry_matter_percent"]
        assert "id" in data
        assert "created_at" in data

    def test_add_duplicate_forage_fails(self, client: TestClient, setup_test_db):
        """Test adding forage with duplicate name fails"""
        forage_data = {
            "name": "Timothy Hay",  # Should already exist from seeding
            "dry_matter_percent": 90.0,
        }

        response = client.post("/api/library/forages", json=forage_data)
        assert response.status_code == 409
        assert "already exists" in response.json()["detail"]

    def test_add_custom_feed(self, client: TestClient, setup_test_db):
        """Test adding custom feed"""
        feed_data = {
            "name": "Test Custom Feed",
            "manufacturer": "Test Company",
            "category": "pellet",
            "dry_matter_percent": 89.0,
            "de_mcal_per_kg": 2.8,
            "crude_protein_percent": 12.0,
            "starch_percent": 20.0,
        }

        response = client.post("/api/library/feeds", json=feed_data)
        assert response.status_code == 200

        data = response.json()
        assert data["name"] == feed_data["name"]
        assert data["manufacturer"] == feed_data["manufacturer"]


class TestAnalyzeEndpoint:
    """Test nutrition analysis endpoint"""

    def get_basic_horse_profile(self):
        """Helper to get basic horse profile"""
        return {
            "name": "Test Horse",
            "age_years": 8.0,
            "weight_kg": 500.0,
            "activity_level": "moderate_work",
            "life_stage": "mature",
            "sex": "gelding",
        }

    def get_basic_diet(self):
        """Helper to get basic diet with known library items"""
        return {
            "forages": [
                {"forage_id": 1, "amount_kg_per_day": 8.0}  # Should be Timothy Hay
            ],
            "feeds": [
                {"feed_id": 1, "amount_kg_per_day": 3.0}  # Should be Performance Mix
            ],
            "supplements": [
                {
                    "supplement_id": 1,
                    "amount_per_day": 1.0,
                    "unit": "servings",
                }  # Should be Salt
            ],
        }

    def test_analyze_happy_path(self, client: TestClient, setup_test_db):
        """Test successful nutrition analysis"""
        request_data = {
            "horse_profile": self.get_basic_horse_profile(),
            "diet_input": self.get_basic_diet(),
        }

        response = client.post("/api/analyze", json=request_data)
        assert response.status_code == 200

        data = response.json()

        # Check response structure
        assert "requirements" in data
        assert "intake" in data
        assert "gaps_excesses" in data
        assert "recommendations" in data
        assert "education_snippets" in data

        # Check requirements
        reqs = data["requirements"]
        assert reqs["de_mcal"] > 0
        assert reqs["crude_protein_g"] > 0

        # Check intake
        intake = data["intake"]
        assert intake["de_mcal"] > 0
        assert intake["crude_protein_g"] > 0

        # Check gaps analysis
        assert len(data["gaps_excesses"]) > 0

        # Check recommendations exist
        assert len(data["recommendations"]) >= 0  # May be empty if diet is adequate

        # Check education snippets
        assert len(data["education_snippets"]) > 0

    def test_analyze_energy_deficit_case(self, client: TestClient, setup_test_db):
        """Test analysis with intentional energy deficit to trigger Critical recommendations"""
        # Create energy deficit by giving very small amounts
        horse_profile = self.get_basic_horse_profile()
        horse_profile["weight_kg"] = 600.0  # Larger horse = more energy needs
        horse_profile["activity_level"] = "heavy_work"  # High energy needs

        energy_deficit_diet = {
            "forages": [
                {"forage_id": 1, "amount_kg_per_day": 2.0}  # Very small amount
            ],
            "feeds": [],  # No concentrates
            "supplements": [],
        }

        request_data = {
            "horse_profile": horse_profile,
            "diet_input": energy_deficit_diet,
        }

        response = client.post("/api/analyze", json=request_data)
        assert response.status_code == 200

        data = response.json()

        # Should have significant energy deficit
        energy_gap = None
        for gap in data["gaps_excesses"]:
            if "energy" in gap["nutrient"].lower():
                energy_gap = gap
                break

        assert (
            energy_gap is not None
        ), f"Energy gap not found. Available nutrients: {[g['nutrient'] for g in data['gaps_excesses']]}"
        assert energy_gap["status"] in [
            "deficit",
            "deficient",
        ], f"Expected deficit status, got: {energy_gap['status']}"
        assert (
            energy_gap["percent_of_requirement"] < 50
        ), "Should have significant energy deficit (less than 50% of requirement)"

        # Should have High or Critical recommendations due to energy deficit
        high_or_critical_recommendations = [
            rec
            for rec in data["recommendations"]
            if rec["priority"] in ["Critical", "High"]
        ]
        assert (
            len(high_or_critical_recommendations) >= 1
        ), "Should have at least one High/Critical recommendation for energy deficit"

        # Check that at least one recommendation mentions energy
        energy_rec_found = any(
            "energy" in rec["message"].lower() or "feed" in rec["message"].lower()
            for rec in high_or_critical_recommendations
        )
        assert (
            energy_rec_found
        ), "Should have energy-related High/Critical recommendation"

    def test_analyze_body_weight_warnings(self, client: TestClient, setup_test_db):
        """Test body weight validation warnings"""
        # Test low body weight warning
        horse_profile = self.get_basic_horse_profile()
        horse_profile["weight_kg"] = 200.0  # Very low

        request_data = {
            "horse_profile": horse_profile,
            "diet_input": self.get_basic_diet(),
        }

        response = client.post("/api/analyze", json=request_data)
        assert response.status_code == 200

        data = response.json()
        warnings = data["requirements"]["warnings"]
        assert any("unusually low" in warning for warning in warnings)

        # Test high body weight warning
        horse_profile["weight_kg"] = 900.0  # Very high

        request_data = {
            "horse_profile": horse_profile,
            "diet_input": self.get_basic_diet(),
        }

        response = client.post("/api/analyze", json=request_data)
        assert response.status_code == 200

        data = response.json()
        warnings = data["requirements"]["warnings"]
        assert any("unusually high" in warning for warning in warnings)

    def test_analyze_missing_forage(self, client: TestClient, setup_test_db):
        """Test analysis with non-existent forage ID"""
        request_data = {
            "horse_profile": self.get_basic_horse_profile(),
            "diet_input": {
                "forages": [
                    {"forage_id": 99999, "amount_kg_per_day": 8.0}  # Non-existent ID
                ],
                "feeds": [],
                "supplements": [],
            },
        }

        response = client.post("/api/analyze", json=request_data)
        assert response.status_code == 404
        assert "not found" in response.json()["detail"]

    def test_analyze_empty_diet(self, client: TestClient, setup_test_db):
        """Test analysis with empty diet fails validation"""
        request_data = {
            "horse_profile": self.get_basic_horse_profile(),
            "diet_input": {"forages": [], "feeds": [], "supplements": []},
        }

        response = client.post("/api/analyze", json=request_data)
        assert response.status_code == 422
        # Should fail Pydantic validation


class TestValidation:
    """Test input validation and error handling"""

    def test_negative_weight_rejected(self, client: TestClient):
        """Test negative body weight is rejected"""
        request_data = {
            "horse_profile": {
                "name": "Test Horse",
                "age_years": 8.0,
                "weight_kg": -500.0,  # Negative weight
                "activity_level": "moderate_work",
                "life_stage": "mature",
                "sex": "gelding",
            },
            "diet_input": {"forages": [{"forage_id": 1, "amount_kg_per_day": 8.0}]},
        }

        response = client.post("/api/analyze", json=request_data)
        assert response.status_code == 422

    def test_negative_feed_amounts_rejected(self, client: TestClient):
        """Test negative feed amounts are rejected"""
        request_data = {
            "horse_profile": {
                "name": "Test Horse",
                "age_years": 8.0,
                "weight_kg": 500.0,
                "activity_level": "moderate_work",
                "life_stage": "mature",
                "sex": "gelding",
            },
            "diet_input": {
                "forages": [
                    {"forage_id": 1, "amount_kg_per_day": -2.0}
                ]  # Negative amount
            },
        }

        response = client.post("/api/analyze", json=request_data)
        assert response.status_code == 422

    def test_supplement_unit_validation(self, client: TestClient):
        """Test supplement unit validation"""
        request_data = {
            "horse_profile": {
                "name": "Test Horse",
                "age_years": 8.0,
                "weight_kg": 500.0,
                "activity_level": "moderate_work",
                "life_stage": "mature",
                "sex": "gelding",
            },
            "diet_input": {
                "forages": [{"forage_id": 1, "amount_kg_per_day": 8.0}],
                "supplements": [
                    {
                        "supplement_id": 1,
                        "amount_per_day": 30.0,
                        "unit": "invalid_unit",
                    }  # Invalid unit
                ],
            },
        }

        response = client.post("/api/analyze", json=request_data)
        assert response.status_code == 422

    def test_valid_supplement_units(self, client: TestClient, setup_test_db):
        """Test valid supplement units are accepted"""
        base_horse = {
            "name": "Test Horse",
            "age_years": 8.0,
            "weight_kg": 500.0,
            "activity_level": "moderate_work",
            "life_stage": "mature",
            "sex": "gelding",
        }

        base_diet = {"forages": [{"forage_id": 1, "amount_kg_per_day": 8.0}]}

        # Test all valid units
        valid_units = ["servings", "g", "ml"]
        for unit in valid_units:
            diet_with_supplement = {
                **base_diet,
                "supplements": [
                    {"supplement_id": 1, "amount_per_day": 30.0, "unit": unit}
                ],
            }

            request_data = {
                "horse_profile": base_horse,
                "diet_input": diet_with_supplement,
            }

            response = client.post("/api/analyze", json=request_data)
            assert response.status_code == 200, f"Unit '{unit}' should be valid"

```

---

## frontend/tests/happy-path.spec.ts

```ts
import { test, expect } from "@playwright/test";

test.describe("EquiFuel Pro Happy Path", () => {
  test("create 600kg jumper in heavy work, add feeds, analyze and expect recommendations", async ({
    page,
  }) => {
    // Navigate to the app
    await page.goto("/");

    // Navigate to Diet Builder
    await page.getByRole("link", { name: "Diet Builder" }).click();
    await page.waitForURL("/diet");

    // Fill in horse profile for 600kg jumper in heavy work
    await page.getByLabel("Horse Name").fill("Test Jumper");
    await page.getByLabel("Age (years)").fill("8");
    await page.getByLabel("Body Weight (kg)").fill("600");
    await page.getByLabel("Activity Level").selectOption("heavy_work");
    await page.getByLabel("Life Stage").selectOption("mature");
    await page.getByLabel("Sex").selectOption("gelding");
    await page.getByLabel("Discipline (Optional)").selectOption("jumping");

    // Wait for the profile to be set and live totals to update
    await page.waitForTimeout(1000);

    // Add Timothy Hay (forage) - use first available forage
    const forageSelect = page.getByLabel("Forage").first();
    await forageSelect.selectOption({ index: 1 });
    await page.getByLabel("Amount (kg/day)").first().fill("8");
    await page.getByRole("button", { name: "Add Forage" }).click();

    // Wait for forage to be added
    await page.waitForTimeout(500);

    // Add feed - use first available feed
    const feedSelect = page.getByLabel("Feed").first();
    await feedSelect.selectOption({ index: 1 });
    await page.getByLabel("Amount (kg/day)").nth(1).fill("4");
    await page.getByRole("button", { name: "Add Feed" }).click();

    // Wait for feed to be added
    await page.waitForTimeout(500);

    // Add supplement (oil equivalent)
    const supplementSelect = page.getByLabel("Supplement").first();
    await supplementSelect.selectOption({ index: 1 });
    await page.getByLabel("Amount").first().fill("100");
    await page.getByRole("button", { name: "Add Supplement" }).click();

    // Wait for supplement to be added
    await page.waitForTimeout(500);

    // Wait for live totals to calculate
    await page.waitForTimeout(2000);

    // Verify live totals are showing some values (not "unknown")
    await expect(page.getByText("DE Energy")).toBeVisible();

    // Navigate to Results for analysis
    await page.getByRole("button", { name: /Analyze Nutrition/ }).click();
    await page.waitForURL("/results");

    // Wait for analysis to complete
    await expect(page.getByText("Nutritional Adequacy")).toBeVisible({
      timeout: 10000,
    });

    // Verify nutrient bars are displayed
    await expect(page.getByText("Energy (DE)")).toBeVisible();
    await expect(page.getByText("Crude Protein")).toBeVisible();
    await expect(page.getByText("Vitamin E")).toBeVisible();

    // Check for special considerations
    await expect(page.getByText("Calcium:Phosphorus Ratio")).toBeVisible();
    await expect(page.getByText("Starch Load")).toBeVisible();

    // Verify recommendations section exists and has content
    await expect(page.getByText("Recommendations")).toBeVisible();

    // Check for at least one recommendation with priority badge
    const priorityBadges = page.getByText(/Critical|High|Medium|Low/).first();
    await expect(priorityBadges).toBeVisible();

    // Verify discipline chip is shown
    await expect(page.getByText("jumping")).toBeVisible();

    // Count recommendations - expect at least one for a performance horse
    const recommendationCards = page.locator(
      '[class*="border-gray-200 rounded-lg"]',
    );
    const recommendationCount = await recommendationCards.count();
    expect(recommendationCount).toBeGreaterThan(0);

    console.log(
      `✅ Found ${recommendationCount} recommendations for heavy work jumper`,
    );

    // Test navigation back to Diet Builder
    await page.getByRole("button", { name: "Modify Diet" }).click();
    await page.waitForURL("/diet");

    // Verify we're back on diet builder with our data preserved
    await expect(page.getByDisplayValue("Test Jumper")).toBeVisible();
    await expect(page.getByDisplayValue("600")).toBeVisible();

    console.log(
      "✅ Heavy work jumper nutrition analysis completed successfully!",
    );
  });

  test("library search and navigation", async ({ page }) => {
    // Navigate to Library
    await page.goto("/library");

    // Test tab switching
    await page.getByRole("button", { name: "Feeds" }).click();
    await expect(page.getByText("Feeds (")).toBeVisible();

    await page.getByRole("button", { name: "Supplements" }).click();
    await expect(page.getByText("Supplements (")).toBeVisible();

    // Go back to Forages
    await page.getByRole("button", { name: "Forages" }).click();

    // Test search functionality
    await page.getByPlaceholder(/Search/).fill("hay");

    // Wait for search debounce
    await page.waitForTimeout(500);

    // Verify search functionality works (results or no results message)
    const hasResults = (await page.locator("tbody tr").count()) > 0;
    const hasNoResultsMessage = await page
      .getByText("No forages found")
      .isVisible();

    expect(hasResults || hasNoResultsMessage).toBeTruthy();

    console.log("✅ Library search and navigation completed successfully!");
  });
});

```

---

## .replit

```toml
modules = ["python-3.11", "nodejs-20"]
[agent]
expertMode = true

[workflows]
runButton = "Project"

[[workflows.workflow]]
name = "Project"
mode = "parallel"
author = "agent"

[[workflows.workflow.tasks]]
task = "workflow.run"
args = "EquiFuel Pro"

[[workflows.workflow]]
name = "EquiFuel Pro"
author = "agent"

[[workflows.workflow.tasks]]
task = "shell.exec"
args = "bash .replit_run.sh"
waitForPort = 5000

[workflows.workflow.metadata]
outputType = "webview"

[[ports]]
localPort = 5000
externalPort = 80

[[ports]]
localPort = 5001
externalPort = 3000

[[ports]]
localPort = 5173
externalPort = 5173

[[ports]]
localPort = 8000
externalPort = 8000

[[ports]]
localPort = 35075
externalPort = 3001

[[ports]]
localPort = 37747
externalPort = 3002

[nix]
channel = "stable-25_05"
packages = ["freetype", "glibcLocales"]

```

---

## replit.nix

_(File not found or missing)_

---


## Notes

### Environment Variables
- `VITE_API_BASE_URL`: Backend API URL (defaults to http://localhost:8000)
- `SESSION_SECRET`: ***REDACTED*** (set via Replit Secrets)

### Build Commands
**Frontend:**
```bash
cd frontend
npm install
npm run dev  # Development server on port 5000
npm run build  # Production build
```

**Backend:**
```bash
cd backend
poetry install
poetry run uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

**Testing:**
```bash
# Backend tests
cd backend && poetry run pytest

# Frontend E2E tests
cd frontend && npm run test:e2e
```

### Database
- Development: SQLite (`backend/equifuel_pro.db`)
- Production: PostgreSQL via Alembic migrations
- Migrations: `backend/alembic/versions/`

---

**End of Code Snapshot**
