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