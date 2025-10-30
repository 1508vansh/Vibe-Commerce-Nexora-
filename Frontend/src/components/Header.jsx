import React from 'react';

const Header = ({ cartItemsCount, currentView, onCartClick, onLogoClick }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={onLogoClick}
          >
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
              <span className="text-white font-bold text-lg">V</span>
            </div>
            <div>
              <span className="text-xl font-bold text-gray-900 block leading-tight">VibeCommerce</span>
              <span className="text-xs text-gray-500 block leading-tight">Premium Shopping</span>
            </div>
          </div>

          {/* Cart Icon */}
          <button
            onClick={onCartClick}
            className="relative p-3 text-gray-600 hover:text-gray-900 transition-colors bg-gray-50 hover:bg-gray-100 rounded-xl group"
          >
            <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5.5M7 13l2.5 5.5m0 0L17 21" />
            </svg>
            
            {/* Cart badge */}
            {cartItemsCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-semibold shadow-sm">
                {cartItemsCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;