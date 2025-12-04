import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { X, Trash2, ShoppingBag, Loader2 } from 'lucide-react';

interface CartDrawerProps {
    onNavigate: (page: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onNavigate }) => {
  const { isOpen, toggleCart, items, removeFromCart, cartTotal, checkout } = useCart();
  const { user } = useAuth();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = async () => {
      if (!user) {
          alert("Please login to complete your purchase.");
          toggleCart();
          onNavigate('login');
          return;
      }
      
      setIsCheckingOut(true);
      const success = await checkout(user.id);
      setIsCheckingOut(false);

      if (success) {
          alert("Order placed successfully! Thank you for your purchase.");
          onNavigate('user-dashboard');
      } else {
          alert("Failed to place order. Please try again.");
      }
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={toggleCart}
      />

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white shadow-2xl z-[70] transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Header */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#b794f4]" />
            <h2 className="text-lg font-bold text-gray-900">Your Cart</h2>
            <span className="bg-[#e0d4fc] text-[#b794f4] text-xs font-bold px-2 py-0.5 rounded-full">{items.length}</span>
          </div>
          <button onClick={toggleCart} className="p-2 hover:bg-gray-200 rounded-full transition">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-60">
              <ShoppingBag className="w-16 h-16 text-gray-300 mb-4" />
              <p className="text-lg font-medium text-gray-900">Your cart is empty</p>
              <button onClick={toggleCart} className="mt-4 text-[#b794f4] font-bold hover:underline">
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.cartId} className="flex gap-4 group">
                {/* Image */}
                <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden shrink-0 border border-gray-200">
                  <img src={item.product.images[0]} alt={item.product.title} className="w-full h-full object-cover" />
                </div>
                
                {/* Details */}
                <div className="flex-1 min-w-0">
                   <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-sm text-gray-900 line-clamp-2 leading-tight">{item.product.title}</h3>
                      <button 
                        onClick={() => removeFromCart(item.cartId)}
                        className="text-gray-400 hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition"
                      >
                         <Trash2 className="w-4 h-4" />
                      </button>
                   </div>
                   <p className="text-[#b794f4] font-bold text-sm">Rs.{item.product.price.toFixed(2)}</p>
                   
                   {/* Upsells */}
                   {item.selectedUpsells.length > 0 && (
                       <div className="mt-2 text-xs text-gray-500 bg-gray-50 p-2 rounded">
                           <p className="font-semibold mb-1">Extras:</p>
                           {item.selectedUpsells.map(u => (
                               <div key={u.id} className="flex justify-between">
                                   <span>+ {u.name}</span>
                                   <span>Rs.{u.price}</span>
                               </div>
                           ))}
                       </div>
                   )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-gray-100 bg-white">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-600 font-medium">Subtotal</span>
              <span className="text-2xl font-black text-gray-900">Rs.{cartTotal.toFixed(2)}</span>
            </div>
            <p className="text-xs text-gray-400 text-center mb-4">Shipping & taxes calculated at checkout</p>
            <button 
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full bg-[#b794f4] hover:bg-[#9f7aea] text-white font-bold py-4 rounded-xl shadow-lg transition transform hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isCheckingOut ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" /> Processing...
                  </>
              ) : 'Checkout Now'}
            </button>
          </div>
        )}
      </div>
    </>
  );
};
