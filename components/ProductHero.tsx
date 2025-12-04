import React, { useState, useEffect } from 'react';
import { Star, Mail, CheckSquare, Coins, ChevronRight, ChevronLeft, Layout, BookOpen, Calendar } from 'lucide-react';
import { UpsellItem, Product } from '../types';
import { useCart } from '../context/CartContext';

const upsellData: UpsellItem[] = [
  { id: 'stock', name: 'Stock & Crypto Tracker', price: 600, originalPrice: 5500, icon: <Layout className="w-6 h-6 text-green-600" /> },
  { id: 'ebook', name: 'Crypto E-Book', price: 600, originalPrice: 5800, icon: <BookOpen className="w-6 h-6 text-yellow-600" /> },
  { id: 'habit', name: 'Habit Tracker', price: 600, originalPrice: 5500, icon: <Calendar className="w-6 h-6 text-red-400" /> },
];

interface ProductHeroProps {
    product: Product;
}

export const ProductHero: React.FC<ProductHeroProps> = ({ product }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [upsells, setUpsells] = useState<Record<string, boolean>>({
    stock: false,
    ebook: false,
    habit: false
  });
  
  const { addToCart } = useCart();

  // Reset image index when product changes
  useEffect(() => {
    setActiveImageIndex(0);
  }, [product.id]);

  const toggleUpsell = (id: string) => {
    setUpsells(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const selectedUpsellItems = upsellData.filter(u => upsells[u.id]);

  const totalPrice = product.price + selectedUpsellItems.reduce((acc, item) => acc + item.price, 0);

  const discountPercentage = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleAddToCart = () => {
    addToCart(product, selectedUpsellItems);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
      
      {/* Left Column: Gallery */}
      <div className="space-y-4">
        <div className="relative aspect-square bg-gray-100 rounded-xl overflow-hidden shadow-sm border border-gray-100 group">
             {/* Dynamic Image Display */}
             <div className="absolute inset-0 flex items-center justify-center bg-[#fdf2f8]">
                <img 
                    src={product.images[activeImageIndex]} 
                    alt={product.title} 
                    className="w-full h-full object-cover transition-all duration-700"
                />
             </div>
             
             {/* Nav Arrows */}
             {product.images.length > 1 && (
                 <>
                    <button 
                        onClick={() => setActiveImageIndex(prev => (prev === 0 ? product.images.length - 1 : prev - 1))}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition hover:bg-white shadow-lg text-slate-800 z-20"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button 
                        onClick={() => setActiveImageIndex(prev => (prev === product.images.length - 1 ? 0 : prev + 1))}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition hover:bg-white shadow-lg text-slate-800 z-20"
                    >
                        <ChevronRight className="w-6 h-6" />
                    </button>
                 </>
             )}
        </div>
        
        <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide">
            {product.images.map((src, idx) => (
                <button 
                    key={idx} 
                    onClick={() => setActiveImageIndex(idx)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${activeImageIndex === idx ? 'border-brand-accent ring-2 ring-brand-accent/20' : 'border-transparent opacity-70 hover:opacity-100'}`}
                >
                    <img src={src} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                </button>
            ))}
        </div>
      </div>

      {/* Right Column: Details */}
      <div className="space-y-6">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
          {product.title}
        </h1>
        
        <div className="flex items-center space-x-2">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
          </div>
          <span className="text-gray-500 text-sm font-medium">({product.reviewCount} Reviews)</span>
        </div>

        <div className="flex items-center space-x-3 bg-gray-50 p-3 rounded-lg w-fit">
          <span className="text-3xl font-bold text-brand-accent">Rs.{totalPrice.toFixed(2)}</span>
          <span className="text-gray-400 line-through text-lg font-medium">Rs.{product.originalPrice.toFixed(2)}</span>
          {discountPercentage > 0 && (
              <span className="bg-brand-accent text-white text-xs font-bold px-2 py-1 rounded-sm uppercase transform -skew-x-12 shadow-sm">Save {discountPercentage}%</span>
          )}
        </div>

        <div className="space-y-3 text-sm text-gray-600 font-medium">
          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-brand-light/30 rounded text-brand-accent"><Mail className="w-4 h-4" /></div>
            <span>Delivery by email</span>
          </div>
          <div className="flex items-center gap-3">
             <div className="p-1.5 bg-brand-light/30 rounded text-brand-accent"><CheckSquare className="w-4 h-4" /></div>
             <span>Easily Track Your Finances</span>
          </div>
          <div className="flex items-center gap-3">
             <div className="p-1.5 bg-brand-light/30 rounded text-brand-accent"><Coins className="w-4 h-4" /></div>
             <span>Manage Your Money Consciously</span>
          </div>
        </div>

        {/* Bundle & Save Box */}
        <div className="border-t border-gray-200 pt-6">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest text-center mb-4">Bundle & Save</h3>
      <button type="button" onClick={() => {
        const whatsappNumber = '923112908417';
        const defaultMessage = encodeURIComponent(`Hi, I'm interested in buying ${product.title} for Rs.${product.price.toFixed(2)}.`);
        window.open(`https://wa.me/${whatsappNumber}?text=${defaultMessage}`, '_blank');
      }} className="w-full text-left border-2 border-brand-accent bg-brand-light/10 rounded-xl p-4 flex justify-between items-center relative overflow-hidden group hover:bg-brand-light/20 transition">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-accent"></div>
                <div className="flex items-center gap-4 pl-2">
                    <div className="w-6 h-6 rounded-full border-[5px] border-brand-accent bg-white shadow-sm"></div>
                    <div>
                        <span className="font-bold text-gray-900 block text-lg">Buy 1</span>
                        <span className="text-xs text-brand-text font-medium">You save Rs.{product.originalPrice - product.price}</span>
                    </div>
                </div>
                <div className="text-right">
                     <span className="block font-bold text-brand-accent text-xl">Rs.{product.price}</span>
                     <span className="block text-xs line-through text-gray-400">Rs.{product.originalPrice}</span>
                </div>
      </button>
        </div>

        <button 
          onClick={handleAddToCart}
          className="w-full bg-brand-accent hover:bg-brand-dark text-white font-bold text-lg py-4 px-6 rounded-xl shadow-xl shadow-brand-accent/20 transition transform hover:-translate-y-1 active:translate-y-0 uppercase tracking-wide"
        >
          Add to cart
        </button>

        {/* Upsells */}
        <div className="space-y-3 pt-2">
          {upsellData.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-brand-light hover:bg-gray-50 transition cursor-pointer" onClick={() => toggleUpsell(item.id)}>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-100 rounded-lg group-hover:bg-white transition">
                    {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-900">{item.name}</h4>
                </div>
              </div>
              <div className="flex items-center gap-4">
                 <div className="text-right">
                    <span className="block font-bold text-brand-accent text-sm">Rs.{item.price.toFixed(2)}</span>
                    <span className="block text-xs line-through text-gray-400">Rs.{item.originalPrice.toFixed(2)}</span>
                 </div>
                 
                 {/* Custom Toggle Switch */}
                 <div className={`w-11 h-6 rounded-full p-1 transition-colors duration-200 ease-in-out ${upsells[item.id] ? 'bg-brand-accent' : 'bg-gray-200'}`}>
                    <div className={`bg-white w-4 h-4 rounded-full shadow-sm transform transition-transform duration-200 ease-in-out ${upsells[item.id] ? 'translate-x-5' : 'translate-x-0'}`} />
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
