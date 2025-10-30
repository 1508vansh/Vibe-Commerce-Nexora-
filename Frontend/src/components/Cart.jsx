import React from 'react';

const Cart = ({ cart, onRemoveFromCart, onUpdateQuantity, onContinueShopping, onCheckout }) => {
  if (cart.items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12 text-center">
          <div className="text-gray-300 mb-6">
            <svg className="w-24 h-24 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} 
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5.5M7 13l2.5 5.5m0 0L17 21" />
            </svg>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-8 text-base sm:text-lg">Add some amazing products to get started with your shopping!</p>
          <button
            onClick={onContinueShopping}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-colors shadow-sm hover:shadow-md"
          >
            Explore Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-8">
        <div className="mb-4 sm:mb-0">
          <h1 className="text-2xl sm:text-4xl font-bold text-gray-900">Shopping Cart</h1>
          <p className="text-gray-600 mt-1 sm:mt-2">{cart.items.length} {cart.items.length === 1 ? 'item' : 'items'} in your cart</p>
        </div>
        <button
          onClick={onContinueShopping}
          className="text-blue-600 hover:text-blue-700 font-semibold flex items-center self-start"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Continue Shopping
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Cart Items */}
        <div className="divide-y divide-gray-100">
          {cart.items.map((item) => (
            <div key={item._id} className="p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
              {/* Product Image */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-lg flex items-center justify-center">
                <img 
                  src={item.productData.image} 
                  alt={item.productData.title}
                  className="w-12 h-12 sm:w-16 sm:h-16 object-contain"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjgwIiBoZWlnaHQ9IjgwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0zMCAzMEg1MFY1MEgzMFYzMFoiIGZpbGw9IiNEQUVBRUYiLz4KPHBhdGggZD0iTTM0IDM0VjQ2SDQwVjQwSDQ2VjQ2SDUyVjM0SDM0WiIgZmlsbD0iIzlDQTBBQiIvPgo8L3N2Zz4=';
                  }}
                />
              </div>
              
              {/* Product Details */}
              <div className="min-w-0">
                <h3 className="font-semibold text-gray-900 text-base sm:text-lg truncate">
                  {item.productData.title}
                </h3>
                <p className="text-gray-600 text-sm mt-1">${item.productData.price} each</p>
              </div>
              
              {/* Quantity Controls */}
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => onUpdateQuantity(item._id, item.quantity - 1)}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600 hover:text-gray-800"
                >
                  −
                </button>
                <span className="w-8 text-center font-semibold text-gray-900 text-base sm:text-lg">{item.quantity}</span>
                <button
                  onClick={() => onUpdateQuantity(item._id, item.quantity + 1)}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600 hover:text-gray-800"
                >
                  +
                </button>
              </div>
              
              {/* Item Total & Remove */}
              <div className="flex items-center space-x-4 w-full sm:w-auto justify-between sm:justify-start">
                <div className="text-right sm:text-left">
                  <p className="font-bold text-gray-900 text-base sm:text-lg">
                    ${(item.productData.price * item.quantity).toFixed(2)}
                  </p>
                </div>
                <button
                  onClick={() => onRemoveFromCart(item._id)}
                  className="text-red-500 hover:text-red-700 p-2 transition-colors"
                  title="Remove item"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Cart Total */}
        <div className="border-t border-gray-100 p-6 bg-gray-50">
          <div className="flex justify-between items-center mb-6">
            <span className="text-xl sm:text-2xl font-bold text-gray-900">Total Amount:</span>
            <span className="text-2xl sm:text-3xl font-bold text-gray-900">${cart.total.toFixed(2)}</span>
          </div>
          
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              onClick={onContinueShopping}
              className="flex-1 bg-white text-gray-700 border-2 border-gray-300 hover:border-gray-400 py-3 px-6 rounded-xl font-semibold transition-colors order-2 sm:order-1"
            >
              Continue Shopping
            </button>
            <button
              onClick={onCheckout}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-xl font-semibold text-lg transition-colors shadow-sm hover:shadow-md order-1 sm:order-2"
            >
              Secure Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;