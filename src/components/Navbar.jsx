import React from 'react';
import { Building2 } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Building2 className="h-8 w-8" style={{color: '#0B2C5C'}} />
            <span className="mr-2 text-2xl font-bold" style={{color: '#0B2C5C'}}>سند</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="text-gray-700 hover:text-blue-900 px-3 py-2 rounded-md font-medium">الرئيسية</a>
            <a href="#features" className="text-gray-700 hover:text-blue-900 px-3 py-2 rounded-md font-medium">خدماتنا</a>
            <button className="text-white px-4 py-2 rounded-md font-medium transition-colors" style={{backgroundColor: '#C49A45'}}>
              تواصل معنا
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

