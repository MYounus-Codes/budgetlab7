import React from 'react';
import { AlertTriangle } from 'lucide-react';

export const MarqueeBanner: React.FC = () => {
  return (
    <div className="bg-brand-accent overflow-hidden py-3 relative z-10">
      <div className="whitespace-nowrap animate-marquee flex space-x-8 items-center text-white text-sm font-bold tracking-wider">
        {[...Array(10)].map((_, i) => (
          <span key={i} className="flex items-center gap-4">
            <AlertTriangle className="w-4 h-4 fill-yellow-400 text-yellow-900" />
            DIGITAL PRODUCTS FOR FREE TODAY ONLY
            <AlertTriangle className="w-4 h-4 fill-yellow-400 text-yellow-900" />
          </span>
        ))}
      </div>
    </div>
  );
};

export const WhyFreeSection: React.FC = () => {
  return (
    <section className="py-20 bg-white text-center px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Why is it free?</h2>
        <p className="text-gray-600 leading-relaxed">
          We're giving away our Budgeting Template for free to celebrate the first anniversary of our project! (You only need to cover the order processing fee)
        </p>
        
        <div className="space-y-4 text-sm md:text-base text-gray-700 mt-12 text-left md:text-center inline-block">
          <div className="flex items-start gap-3">
             <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" fill="#fef08a" />
             <span>This is a digital product – no physical items will be shipped!</span>
          </div>
          <div className="flex items-start gap-3">
             <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" fill="#fef08a" />
             <span>To download all files, please use the SAFARI or CHROME browser.</span>
          </div>
          <div className="flex items-start gap-3">
             <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" fill="#fef08a" />
             <span>SIMPLEBUDGETT does not offer returns, exchanges, cancellations, or refunds due to the digital nature of the product. Please read the full description carefully before making a purchase!</span>
          </div>
          <div className="flex items-start gap-3">
             <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" fill="#fef08a" />
             <span>The files are for personal use only – they may not be resold, copied, distributed, modified, shared, or used for commercial purposes.</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export const FeatureHighlight: React.FC = () => {
  return (
    <section className="relative bg-brand-light pb-32 pt-24 overflow-hidden">
      {/* Top Wave */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
          <svg className="relative block w-[calc(100%+1.3px)] h-[50px] transform rotate-180" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
             <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" fill="#ffffff"></path>
          </svg>
      </div>

      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
         <div className="bg-[#fff7ed] rounded-3xl p-6 shadow-xl border-4 border-white transform rotate-[-2deg]">
            <h3 className="text-center font-black text-2xl uppercase mb-4 tracking-tighter">Take a look inside the<br/>budget spreadsheet</h3>
            <img src="https://picsum.photos/id/48/600/400" className="rounded-lg shadow-inner w-full" alt="Spreadsheet preview" />
            <div className="flex justify-between text-[10px] font-bold mt-2 px-4 text-gray-600">
               <span>Enter the amount you had left</span>
               <span>Track your bills</span>
               <span>Track where your money goes</span>
            </div>
         </div>

         <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
               Take control of your finances
            </h2>
         </div>
      </div>

      {/* Bottom Wave */}
       <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg className="relative block w-[calc(100%+1.3px)] h-[50px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
             <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" fill="#ffffff"></path>
          </svg>
      </div>
    </section>
  );
};