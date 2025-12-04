import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, UpsellItem } from '../types';
import { db } from '../lib/db';

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  addToCart: (product: Product, upsells: UpsellItem[]) => void;
  removeFromCart: (cartId: string) => void;
  toggleCart: () => void;
  clearCart: () => void;
  checkout: (userId: string) => Promise<boolean>;
  cartTotal: number;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  // Load cart from local storage on mount (Cart stays local until checkout)
  useEffect(() => {
    const savedCart = localStorage.getItem('simplebudgett_cart');
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to load cart", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('simplebudgett_cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (product: Product, upsells: UpsellItem[]) => {
    const newItem: CartItem = {
      cartId: Math.random().toString(36).substr(2, 9),
      product,
      selectedUpsells: upsells,
    };
    setItems(prev => [...prev, newItem]);
    setIsOpen(true);
  };

  const removeFromCart = (cartId: string) => {
    setItems(prev => prev.filter(item => item.cartId !== cartId));
  };

  const clearCart = () => {
    setItems([]);
  };

  const toggleCart = () => {
    setIsOpen(prev => !prev);
  };

  const cartTotal = items.reduce((total, item) => {
    const productPrice = item.product.price;
    const upsellsPrice = item.selectedUpsells.reduce((sum, u) => sum + u.price, 0);
    return total + productPrice + upsellsPrice;
  }, 0);

  const checkout = async (userId: string): Promise<boolean> => {
      if (items.length === 0) return false;
      const order = await db.createOrder(userId, items, cartTotal);
      if (order) {
          clearCart();
          setIsOpen(false);
          return true;
      }
      return false;
  };

  const cartCount = items.length;

  return (
    <CartContext.Provider value={{ items, isOpen, addToCart, removeFromCart, toggleCart, clearCart, checkout, cartTotal, cartCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
