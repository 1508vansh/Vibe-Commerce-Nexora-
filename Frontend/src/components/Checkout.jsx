import React, { useState } from 'react';

const Checkout = ({ cart, sessionId, onBackToCart, onOrderComplete }) => {
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    phone: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [receipt, setReceipt] = useState(null);

  const handleInputChange = (e) => {
    setCustomerInfo({
      ...customerInfo,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      const response = await fetch('http://localhost:5000/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          cartItems: cart.items,
          customerInfo,
          sessionId
        }),
      });

      if (!response.ok) throw new Error('Checkout failed');
      
      const receiptData = await response.json();
      setReceipt(receiptData);
      setOrderComplete(true);
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Checkout failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (orderComplete && receipt) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Success Header */}
          <div className="from-green-500 to-emerald-600 p-8 text-center text-white">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
            </div>
            <h2 className="text-3xl font-bold mb-2 text-green-500">Order Confirmed!</h2>
            <p className="text-green-600 opacity-90">Thank you for your purchase. Your order is being processed.</p>
          </div>

          {/* Receipt Details */}
          <div className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Order Summary */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h3>
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
                    <span className="text-gray-600">Order ID</span>
                    <span className="font-semibold text-gray-900">{receipt.orderId}</span>
                  </div>
                  <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
                    <span className="text-gray-600">Order Date</span>
                    <span className="font-semibold text-gray-900">
                      {new Date(receipt.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
                    <span className="text-gray-600">Order Time</span>
                    <span className="font-semibold text-gray-900">
                      {new Date(receipt.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Amount</span>
                    <span className="text-2xl font-bold text-gray-900">${receipt.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Customer Information */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Customer Information</h3>
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="mb-3">
                    <span className="text-sm text-gray-500 block">Name</span>
                    <span className="font-semibold text-gray-900">{receipt.customerInfo.name}</span>
                  </div>
                  <div className="mb-3">
                    <span className="text-sm text-gray-500 block">Email</span>
                    <span className="font-semibold text-gray-900">{receipt.customerInfo.email}</span>
                  </div>
                  {receipt.customerInfo.phone && (
                    <div className="mb-3">
                      <span className="text-sm text-gray-500 block">Phone</span>
                      <span className="font-semibold text-gray-900">{receipt.customerInfo.phone}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Order Items</h3>
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                {receipt.items.map((item, index) => (
                  <div key={item._id} className={`flex items-center p-4 ${index !== receipt.items.length - 1 ? 'border-b border-gray-100' : ''}`}>
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mr-4">
                      <img 
                        src={item.productData.image} 
                        alt={item.productData.title}
                        className="w-10 h-10 object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-gray-900 text-sm truncate">
                        {item.productData.title}
                      </h4>
                      <p className="text-gray-600 text-sm">Qty: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">
                        ${(item.productData.price * item.quantity).toFixed(2)}
                      </p>
                      <p className="text-gray-600 text-sm">${item.productData.price} each</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Total Summary */}
            <div className="from-gray-50 to-blue-50 rounded-lg p-6 border border-gray-200">
              <div className="flex justify-between items-center text-2xl font-bold text-gray-900">
                <span>Total Paid</span>
                <span>${receipt.total.toFixed(2)}</span>
              </div>
              <p className="text-gray-600 text-sm mt-2 text-center">
                A confirmation email has been sent to {receipt.customerInfo.email}
              </p>
            </div>

            {/* Continue Shopping Button */}
            <button
              onClick={onOrderComplete}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-xl font-semibold text-lg transition-colors mt-6"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <button
        onClick={onBackToCart}
        className="flex items-center text-blue-600 hover:text-blue-700 mb-6 font-medium"
      >
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Cart
      </button>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="from-blue-600 to-blue-700 p-6 text-white">
          <h1 className="text-2xl font-bold">Checkout</h1>
          <p className="text-blue-100 opacity-90 mt-1">Complete your purchase</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Customer Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={customerInfo.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Mr.Hemant"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={customerInfo.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="hemant@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={customerInfo.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="+91 XXXXXXXXXX"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Address *
                </label>
                <input
                  type="text"
                  name="address"
                  required
                  value={customerInfo.address}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="123 Main St"
                />
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
            <div className="space-y-3 bg-gray-50 rounded-lg p-4">
              {cart.items.map((item) => (
                <div key={item._id} className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-200 rounded flex items-center justify-center">
                      <img 
                        src={item.productData.image} 
                        alt={item.productData.title}
                        className="w-8 h-8 object-contain"
                      />
                    </div>
                    <span className="text-gray-700">{item.productData.title} × {item.quantity}</span>
                  </div>
                  <span className="font-semibold text-gray-900">
                    ${(item.productData.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t mt-4 pt-4">
              <div className="flex justify-between text-xl font-bold">
                <span>Total:</span>
                <span>${cart.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isProcessing || cart.items.length === 0}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-4 px-6 rounded-xl font-semibold text-lg transition-colors shadow-sm hover:shadow-md"
          >
            {isProcessing ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Processing...
              </div>
            ) : (
              `Complete Order - $${cart.total.toFixed(2)}`
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;