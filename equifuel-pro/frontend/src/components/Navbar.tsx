import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const linkClass = (path: string) => {
    return `px-3 py-2 rounded-md text-sm font-medium transition duration-200 ${
      isActive(path)
        ? "bg-blue-700 text-white"
        : "text-blue-100 hover:text-white hover:bg-blue-500"
    }`;
  };

  return (
    <nav className="bg-blue-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <Link
              to="/"
              className="text-white text-xl font-bold hover:text-blue-200"
            >
              EquiFuel Pro
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-4">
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
            <Link to="/about" className={linkClass("/about")}>
              About
            </Link>
          </div>

          {/* Mobile navigation - simple responsive approach */}
          <div className="md:hidden">
            <div className="grid grid-cols-2 gap-1 text-xs">
              <Link to="/" className={`${linkClass("/")} text-center py-1`}>
                Home
              </Link>
              <Link
                to="/diet"
                className={`${linkClass("/diet")} text-center py-1`}
              >
                Diet
              </Link>
              <Link
                to="/results"
                className={`${linkClass("/results")} text-center py-1`}
              >
                Results
              </Link>
              <Link
                to="/library"
                className={`${linkClass("/library")} text-center py-1`}
              >
                Library
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
