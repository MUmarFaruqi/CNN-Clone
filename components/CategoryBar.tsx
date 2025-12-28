
import React from 'react';
import { NavLink } from 'react-router-dom';
import { CATEGORIES } from '../constants';

const CategoryBar: React.FC = () => {
  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm overflow-x-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex whitespace-nowrap scrollbar-hide">
        {CATEGORIES.map((cat) => (
          <NavLink
            key={cat}
            to={`/category/${cat}`}
            className={({ isActive }) => 
              `px-4 py-3 text-sm font-bold uppercase tracking-wide transition-all border-b-2 hover:text-red-600 ${
                isActive ? 'border-red-600 text-red-600' : 'border-transparent text-gray-600'
              }`
            }
          >
            {cat}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default CategoryBar;
