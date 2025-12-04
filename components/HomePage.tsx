import React, { useEffect, useState } from 'react';
import { Tag, Loader2 } from 'lucide-react';
import { db } from '../lib/db';
import { Product } from '../types';

interface HomePageProps {
    onNavigate: (page: 'download', productId?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
        setIsLoading(true);
        const data = await db.getProducts();
        setProducts(data);
        setIsLoading(false);
    };
    fetchProducts();
  }, []);

  if (isLoading) {
      return (
          <div className="w-full h-96 flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-[#b794f4] animate-spin" />
          </div>
      );
  }

  return (
    <div className="w-full pt-16 pb-32 font-sans bg-gray-50/50">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
       <h1 className="text-3xl font-extrabold text-center mb-12 text-gray-900 tracking-tight">
        Download Now
      </h1>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
             <div 
                key={product.id}
                onClick={() => onNavigate('download', product.id)}
                className="group relative w-full bg-white rounded-[1.5rem] shadow-sm hover:shadow-xl cursor-pointer hover:-translate-y-1 transition-all duration-300 border border-gray-100 p-4"
              >
                
                {/* Image Area */}
                <div className="relative aspect-[4/3] bg-gray-100 rounded-xl overflow-hidden mb-4">
                    <img 
                        src={product.images[0]} 
                        alt={product.title} 
                        className="w-full h-full object-cover opacity-95 group-hover:scale-105 transition-all duration-500"
                    />
                    
                     {/* Purple Banner */}
                     <div className="absolute bottom-0 left-0 w-full bg-[#c4b5fd]/95 backdrop-blur-sm py-2 px-4 flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-white font-bold text-[10px] uppercase tracking-wider">
                            <Tag className="w-3 h-3 fill-current" />
                            {product.originalPrice > product.price ? `Save ${Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%` : 'Featured'}
                        </div>
                        <span className="text-[8px] font-extrabold text-gray-800 uppercase tracking-widest opacity-80">SimpleBudgett</span>
                     </div>
                </div>

                {/* Card Content */}
                <div className="text-center pb-1 px-1">
                    <h2 className="text-[15px] font-bold text-gray-800 mb-2 leading-tight line-clamp-2 min-h-[40px]">
                        {product.title}
                    </h2>
                    <div className="flex items-center justify-center gap-2.5 bg-gray-50 rounded-lg py-2">
                        <span className="text-base font-black text-[#b794f4]">Rs.{product.price.toFixed(2)}</span>
                        {product.originalPrice > product.price && (
                             <span className="text-xs font-bold text-gray-400 line-through decoration-2 opacity-70">Rs.{product.originalPrice.toFixed(2)}</span>
                        )}
                    </div>
                </div>
              </div>
          ))}
      </div>
      </div>
    </div>
  );
};
