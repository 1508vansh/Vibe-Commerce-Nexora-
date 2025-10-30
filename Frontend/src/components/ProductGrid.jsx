import React from 'react';

const ProductGrid = ({ products, onAddToCart, onProductClick, error }) => {
  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-500 text-lg mb-4">😔 {error}</div>
        <button 
          onClick={() => window.location.reload()}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Discover Amazing Products</h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Handpicked collection of premium products with exceptional quality and value
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <div 
            key={product.id} 
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
            onClick={() => onProductClick(product)}
          >
            {/* Product Image */}
            <div className="h-56 bg-gray-50 flex items-center justify-center p-4 relative overflow-hidden">
              <img 
                src={product.image} 
                alt={product.title}
                className="h-44 w-44 object-contain transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik03NSA1MEgxMjVWMTUwSDc1VjUwWiIgZmlsbD0iI0RBRUFFRiIvPgo8cGF0aCBkPSJNODUgNjBWMTAwSDEwMFY4NUgxMTVWMTAwSDEzNVY2MEg4NVoiIGZpbGw9IiM5Q0EwQUIiLz4KPC9zdmc+';
                }}
              />
              <div className="absolute top-3 right-3 bg-white rounded-full px-3 py-1 shadow-sm">
                <span className="text-sm font-medium text-gray-700">${product.price}</span>
              </div>
            </div>
            
            {/* Product Info */}
            <div className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold px-2 py-1 bg-blue-50 text-blue-700 rounded-full capitalize">
                  {product.category}
                </span>
                <div className="flex items-center bg-yellow-50 px-2 py-1 rounded-full">
                  <span className="text-yellow-500 text-sm">★</span>
                  <span className="text-xs text-gray-700 ml-1 font-medium">
                    {product.rating?.rate || '4.5'}
                  </span>
                </div>
              </div>
              
              <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 leading-tight text-sm">
                {product.title}
              </h3>
              
              <div className="flex items-center justify-between mt-4">
                <div>
                  <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                </div>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart(product.id);
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors shadow-sm hover:shadow-md"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;