import React, { useState, useEffect } from 'react';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Header from './components/Header';
import ProductModal from './components/ProductModal';
import { useState } from 'react';

function App() {
  const [currentView, setCurrentView] = useState('products');
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [sessionId] = useState(() => {
    const storedSessionId = localStorage.getItem('sessionId');
    if (storedSessionId) return storedSessionId;
    
    const newSessionId = 'session-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('sessionId', newSessionId);
    return newSessionId;
  });

  // Fetch products from Fake Store API
  useEffect(() => {
    fetchProducts();
    fetchCart();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError('');
      //replace localhost api with production api later
      const response = await fetch('http://localhost:5000/api/products');
      if (!response.ok) throw new Error('Failed to fetch products');
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
      setError('Unable to load products. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const fetchCart = async () => {
    try {
      //replace localhost api with production api later
      const response = await fetch(`http://localhost:5000/api/cart?sessionId=${sessionId}`);
      if (!response.ok) throw new Error('Failed to fetch cart');
      const data = await response.json();
      setCart(data);
    } catch (error) {
      console.error('Error fetching cart:', error);
      setError('Unable to load cart.');
    }
  };

  const addToCart = async (productId) => {
    try {
      //replace localhost api with production api later
      const response = await fetch('http://localhost:5000/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          productId, 
          quantity: 1,
          sessionId 
        }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to add to cart');
      }
      
      fetchCart(); // Refresh cart data
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert(`Error: ${error.message}`);
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      //replace localhost api with production api later
      const response = await fetch(`http://localhost:5000/api/cart/${itemId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ sessionId }),
      });
      
      if (!response.ok) throw new Error('Failed to remove from cart');
      fetchCart();
    } catch (error) {
      console.error('Error removing from cart:', error);
      alert('Error removing item from cart');
    }
  };

  const updateCartQuantity = async (itemId, newQuantity) => {
    try {
      if (newQuantity < 1) {
        removeFromCart(itemId);
        return;
      }
      //replace localhost api with production api later
      //can be replaced fetch with axios...
      const response = await fetch(`http://localhost:5000/api/cart/${itemId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          quantity: newQuantity,
          sessionId 
        }),
      });

      if (!response.ok) throw new Error('Failed to update quantity');
      fetchCart();
    } catch (error) {
      console.error('Error updating quantity:', error);
      alert('Error updating quantity');
    }
  };

  const handleCheckout = () => {
    setCurrentView('checkout');
  };

  const handleBackToProducts = () => {
    setCurrentView('products');
  };

  const openProductModal = (product) => {
    setSelectedProduct(product);
  };

  const closeProductModal = () => {
    setSelectedProduct(null);
  };

  if (loading && currentView === 'products') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header 
          cartItemsCount={cart.items.reduce((sum, item) => sum + item.quantity, 0)}
          currentView={currentView}
          onCartClick={() => setCurrentView('cart')}
          onLogoClick={() => setCurrentView('products')}
        />
        <div className="container mx-auto px-4 py-8 flex justify-center items-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading amazing products...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        cartItemsCount={cart.items.reduce((sum, item) => sum + item.quantity, 0)}
        currentView={currentView}
        onCartClick={() => setCurrentView('cart')}
        onLogoClick={() => setCurrentView('products')}
      />
      
      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
          <div className="container mx-auto">
            <div className="flex justify-between items-center">
              <p className="text-red-700">{error}</p>
              <button 
                onClick={() => setError('')}
                className="text-red-500 hover:text-red-700"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      )}
      
      <main className="container mx-auto px-4 py-8">
        {currentView === 'products' && (
          <ProductGrid 
            products={products} 
            onAddToCart={addToCart}
            onProductClick={openProductModal}
            error={error}
          />
        )}
        
        {currentView === 'cart' && (
          <Cart 
            cart={cart}
            onRemoveFromCart={removeFromCart}
            onUpdateQuantity={updateCartQuantity}
            onContinueShopping={handleBackToProducts}
            onCheckout={handleCheckout}
          />
        )}
        
        {currentView === 'checkout' && (
          <Checkout 
            cart={cart}
            sessionId={sessionId}
            onBackToCart={() => setCurrentView('cart')}
            onOrderComplete={handleBackToProducts}
          />
        )}
      </main>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct}
          onClose={closeProductModal}
          onAddToCart={addToCart}
        />
      )}
    </div>
  );
}

export default App;