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
