
import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="bg-[#000000] text-white py-4 px-6 md:px-12 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-6">
          <button className="md:hidden text-2xl">
            <i className="fas fa-bars"></i>
          </button>
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-[#cc0000] px-3 py-1 text-2xl font-black tracking-tighter">
              GNP
            </div>
            <span className="hidden md:block text-xl font-bold tracking-tight">GLOBAL NEWS PULSE</span>
          </Link>
        </div>
        
        <div className="flex items-center gap-6 text-sm font-medium">
          <div className="hidden lg:flex gap-6 uppercase tracking-wider">
            <Link to="/category/World" className="hover:text-red-500 transition-colors">World</Link>
            <Link to="/category/Politics" className="hover:text-red-500 transition-colors">Politics</Link>
            <Link to="/category/Tech" className="hover:text-red-500 transition-colors">Tech</Link>
            <Link to="/category/Business" className="hover:text-red-500 transition-colors">Business</Link>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-800 rounded-full transition-colors">
              <i className="fas fa-search"></i>
            </button>
            <button className="hidden sm:block bg-white text-black px-4 py-1.5 rounded-full font-bold hover:bg-red-500 hover:text-white transition-colors">
              Log In
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
