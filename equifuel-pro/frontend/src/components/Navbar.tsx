import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-blue-600 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <h1 className="text-white text-xl font-bold">EquiFuel Pro</h1>
          </div>
          <div className="hidden md:flex space-x-6">
            <a href="#" className="text-white hover:text-blue-200 transition duration-200">
              Dashboard
            </a>
            <a href="#" className="text-white hover:text-blue-200 transition duration-200">
              Horses
            </a>
            <a href="#" className="text-white hover:text-blue-200 transition duration-200">
              Nutrition
            </a>
            <a href="#" className="text-white hover:text-blue-200 transition duration-200">
              Reports
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;