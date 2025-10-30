import React from 'react';

const ProductModal = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  const [addedToCard, setAddedToCart] = React.useState(false);

  const handleAddToCart = () => {
    setAddedToCart(true);
    onAddToCart(product.id);
    // Optional: Show confirmation or close modal
  };

  return (
    <div className="fixed inset-0 bg-transparent flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div 
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col lg:flex-row">
          {/* Product Image */}
          <div className="lg:w-1/2 p-6 flex items-center justify-center bg-gray-50">
            <img 
              src={product.image} 
              alt={product.title}
              className="w-full h-80 lg:h-96 object-contain"
              onError={(e) => {
                e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDQwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNTAgMTAwSDI1MFYzMDBIMTUwVjEwMFoiIGZpbGw9IiNEQUVBRUYiLz4KPHBhdGggZD0iTTE3MCAxMjBWMjAwSDIwMFYxNzBIMjMwVjIwMEgyNzBWMTIwSDE3MFoiIGZpbGw9IiM5Q0EwQUIiLz4KPC9zdmc+';
              }}
            />
          </div>

          {/* Product Details */}
          <div className="lg:w-1/2 p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="inline-block bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium capitalize mb-2">
                  {product.category}
                </span>
                <h2 className="text-2xl font-bold text-gray-900 leading-tight">
                  {product.title}
                </h2>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Rating */}
            <div className="flex items-center mb-4">
              <div className="flex items-center bg-yellow-50 px-3 py-1 rounded-full">
                <span className="text-yellow-500">★</span>
                <span className="text-sm text-gray-700 ml-1 font-medium">
                  {product.rating?.rate || '4.5'} ({product.rating?.count || '100'} reviews)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="mb-6">
              <span className="text-3xl font-bold text-gray-900">${product.price}</span>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Features */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Features</h3>
              <ul className="text-gray-600 space-y-1">
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Premium quality materials
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Free shipping available
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  30-day return policy
                </li>
              </ul>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={addedToCard}
              className="w-full bg-blue-600 disabled:bg-gray-400 hover:bg-blue-700 text-white py-4 px-6 rounded-xl font-semibold text-lg transition-colors shadow-sm hover:shadow-md flex items-center justify-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5.5M7 13l2.5 5.5m0 0L17 21" />
              </svg>
              {addedToCard?'Added':"Add to Cart"} - ${product.price}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;