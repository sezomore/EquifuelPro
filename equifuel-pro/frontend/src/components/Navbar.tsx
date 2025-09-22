import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Button from "./ui/Button";

const Navbar: React.FC = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const linkClass = (path: string) => {
    return `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      isActive(path)
        ? "bg-white/20 text-white shadow-sm"
        : "text-brand-100 hover:text-white hover:bg-white/10"
    }`;
  };

  const HorseIcon = () => (
    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
    </svg>
  );

  return (
    <nav className="bg-gradient-to-r from-brand-navy to-brand-teal shadow-lg sticky top-0 z-50">
      <div className="container">
        <div className="flex justify-between items-center py-4">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3">
            <div className="bg-white/10 p-2 rounded-lg">
              <HorseIcon />
            </div>
            <Link
              to="/"
              className="text-white text-xl font-bold hover:text-brand-100 transition-colors"
            >
              EquiFuel Pro
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            <Link to="/" className={linkClass("/")}>
              Dashboard
            </Link>
            <Link to="/diet" className={linkClass("/diet")}>
              Diet Builder
            </Link>
            <Link to="/results" className={linkClass("/results")}>
              Results
            </Link>
            <Link to="/library" className={linkClass("/library")}>
              Library
            </Link>
            <Link to="/forage-lots" className={linkClass("/forage-lots")}>
              Forage Lots
            </Link>
            <Link to="/about" className={linkClass("/about")}>
              About
            </Link>
            
            {/* CTA Button */}
            <div className="ml-4 pl-4 border-l border-white/20">
              <Link to="/diet">
                <Button 
                  variant="secondary" 
                  size="sm"
                  className="bg-white/90 text-brand-navy hover:bg-white"
                >
                  Start Analysis
                </Button>
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-brand-100 focus:outline-none focus:text-white transition-colors"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-white/20">
            <div className="pt-4 space-y-2">
              <Link 
                to="/" 
                className={`block ${linkClass("/")}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link 
                to="/diet" 
                className={`block ${linkClass("/diet")}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Diet Builder
              </Link>
              <Link 
                to="/results" 
                className={`block ${linkClass("/results")}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Results
              </Link>
              <Link 
                to="/library" 
                className={`block ${linkClass("/library")}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Library
              </Link>
              <Link 
                to="/about" 
                className={`block ${linkClass("/about")}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </Link>
              
              <div className="pt-4">
                <Link to="/diet" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button 
                    variant="secondary" 
                    className="w-full bg-white/90 text-brand-navy hover:bg-white"
                  >
                    Start Analysis
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;