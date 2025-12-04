import React, { useState } from 'react';
import { User, ShoppingBag, PiggyBank, ArrowUp, ChevronUp, Menu as MenuIcon, X, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

interface HeaderProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activePage, onNavigate }) => {
  const { user, logout } = useAuth();
  const { cartCount, toggleCart } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleProfileClick = () => {
    if (user) {
        setIsProfileOpen(!isProfileOpen);
    } else {
        onNavigate('login');
    }
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
      logout();
      setIsProfileOpen(false);
      onNavigate('home');
  };

  const handleDashboardNav = () => {
      if (user?.role === 'admin') {
          onNavigate('admin-dashboard');
      } else {
          onNavigate('user-dashboard');
      }
      setIsProfileOpen(false);
  };

  const handleNavClick = (page: string) => {
      onNavigate(page);
      setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm h-24 flex items-center font-sans">
      <div className="w-full max-w-[1400px] mx-auto px-6 lg:px-12 relative flex items-center justify-between">
        
        {/* Left Section: Mobile Menu & Desktop Nav */}
        <div className="flex items-center">
            {/* Mobile menu toggle */}
            <button 
                className="md:hidden mr-4 p-2 -ml-2 text-gray-600 hover:text-gray-900 focus:outline-none transition-transform active:scale-95"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
                <span className="sr-only">Menu</span>
            </button>
            <div className="md:hidden mr-2 hidden sm:block">
                 <span className="font-bold text-gray-500 text-sm cursor-pointer select-none" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>Menu</span>
            </div>

            {/* Desktop Nav - Left Aligned */}
            <nav className="hidden md:flex items-center gap-8">
              <button 
                onClick={() => onNavigate('home')} 
                className={`transition text-sm font-bold tracking-wide ${
                    activePage === 'home' 
                    ? 'bg-[#b794f4] hover:bg-[#9f7aea] text-white px-5 py-2 rounded-lg shadow-sm hover:-translate-y-0.5 transform' 
                    : 'text-gray-900 font-medium hover:text-[#b794f4]'
                }`}
              >
                Home
              </button>
              
              <button 
                onClick={() => onNavigate('contact')}
                className={`transition text-sm tracking-wide ${
                    activePage === 'contact' 
                    ? 'text-[#b794f4] font-bold' 
                    : 'text-gray-600 font-medium hover:text-[#b794f4]'
                }`}
              >
                Contact
              </button>

              {user?.role === 'admin' && (
                  <button 
                    onClick={() => onNavigate('admin-dashboard')}
                    className={`transition text-sm tracking-wide ${
                        activePage === 'admin-dashboard' 
                        ? 'text-[#b794f4] font-bold' 
                        : 'text-gray-600 font-medium hover:text-[#b794f4]'
                    }`}
                  >
                    Admin
                  </button>
              )}
            </nav>
        </div>

        {/* Center Section: Logo (Absolute Centered) */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10" onClick={() => onNavigate('home')}>
             <div className="flex flex-col items-center justify-center w-20 h-20 rounded-full border-[3px] border-[#b794f4] bg-white text-[#b794f4] relative group cursor-pointer hover:scale-105 transition-transform shadow-sm">
                 <div className="flex flex-col items-center leading-none scale-110">
                    <span className="text-[0.55rem] font-black uppercase tracking-widest relative -bottom-0.5">Simple</span>
                    <div className="relative">
                        <PiggyBank className="w-8 h-8 stroke-[1.5]" />
                        <span className="absolute -right-2 top-1/2 -translate-y-1/2 font-bold text-xs">$</span>
                    </div>
                    <span className="text-[0.45rem] font-black uppercase tracking-widest relative -top-0.5">Budgett</span>
                 </div>
             </div>
        </div>

        {/* Right Section: Icons */}
        <div className="flex items-center gap-6">
             {/* Desktop Icons */}
             <div className="hidden md:flex items-center gap-5 text-gray-700">
                <div className="relative">
                    <button 
                        onClick={handleProfileClick}
                        className="hover:text-[#b794f4] transition flex items-center gap-2"
                    >
                        {user?.avatar ? (
                            <img src={user.avatar} alt="Profile" className="w-8 h-8 rounded-full border border-gray-200" />
                        ) : (
                            <User className="w-6 h-6 stroke-[1.5]" />
                        )}
                    </button>
                    {/* Desktop Profile Dropdown */}
                    {isProfileOpen && user && (
                        <div className="absolute top-full right-0 mt-3 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-slideDown origin-top-right">
                             <div className="px-4 py-3 border-b border-gray-50 mb-1 bg-gray-50/50">
                                <p className="text-sm font-bold text-gray-900 truncate">{user.name}</p>
                                <p className="text-xs text-gray-500 truncate">{user.email}</p>
                            </div>
                            <button onClick={handleDashboardNav} className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#b794f4] flex items-center gap-3 transition-colors">
                                <LayoutDashboard className="w-4 h-4" /> Dashboard
                            </button>
                            <button onClick={handleLogout} className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-3 transition-colors">
                                <LogOut className="w-4 h-4" /> Sign Out
                            </button>
                        </div>
                    )}
                </div>

                <button 
                    onClick={toggleCart}
                    className="hover:text-[#b794f4] transition relative"
                >
                    <ShoppingBag className="w-6 h-6 stroke-[1.5]" />
                    <span className="absolute -top-1 -right-1.5 min-w-[1rem] h-4 bg-black text-white text-[10px] font-bold flex items-center justify-center rounded-full px-1">
                        {cartCount}
                    </span>
                </button>
             </div>
             
             {/* Mobile Right Icons */}
             <div className="flex md:hidden items-center gap-4">
                 <div className="relative">
                     <button onClick={handleProfileClick}>
                         {user?.avatar ? (
                            <img src={user.avatar} alt="Profile" className="w-8 h-8 rounded-full border border-gray-200" />
                        ) : (
                            <User className="w-6 h-6 text-gray-700" />
                        )}
                     </button>
                      {/* Mobile Profile Dropdown */}
                      {isProfileOpen && user && (
                        <div className="absolute top-full right-0 mt-3 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-slideDown origin-top-right">
                             <div className="px-4 py-2 border-b border-gray-50 mb-1 bg-gray-50/50">
                                <p className="text-sm font-bold text-gray-900 truncate">{user.name}</p>
                            </div>
                            <button onClick={handleDashboardNav} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#b794f4] flex items-center gap-2">
                                <LayoutDashboard className="w-4 h-4" /> Dashboard
                            </button>
                            <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                                <LogOut className="w-4 h-4" /> Sign Out
                            </button>
                        </div>
                    )}
                 </div>

                  <button onClick={toggleCart} className="relative">
                      <ShoppingBag className="w-6 h-6 text-gray-700" />
                      {cartCount > 0 && (
                          <span className="absolute -top-1 -right-1.5 min-w-[1rem] h-4 bg-black text-white text-[10px] font-bold flex items-center justify-center rounded-full px-1">
                            {cartCount}
                          </span>
                      )}
                  </button>
             </div>
        </div>

        {/* Mobile Menu Overlay - Animated */}
        {isMobileMenuOpen && (
            <div className="absolute top-[100%] left-0 w-full bg-white border-t border-gray-100 shadow-xl py-6 px-6 flex flex-col gap-4 md:hidden z-40 animate-slideDown origin-top">
                <button 
                    onClick={() => handleNavClick('home')}
                    className={`text-left text-lg font-bold ${activePage === 'home' ? 'text-[#b794f4]' : 'text-gray-800'}`}
                >
                    Home
                </button>
                <button 
                    onClick={() => handleNavClick('contact')}
                    className={`text-left text-lg font-bold ${activePage === 'contact' ? 'text-[#b794f4]' : 'text-gray-800'}`}
                >
                    Contact
                </button>
                
                {user?.role === 'admin' && (
                    <button 
                        onClick={() => handleNavClick('admin-dashboard')}
                        className={`text-left text-lg font-bold ${activePage === 'admin-dashboard' ? 'text-[#b794f4]' : 'text-gray-800'}`}
                    >
                        Admin Dashboard
                    </button>
                )}
                 
                 <div className="h-px bg-gray-100 my-2"></div>

                 {user ? (
                     <>
                        <button onClick={() => handleNavClick(user.role === 'admin' ? 'admin-dashboard' : 'user-dashboard')} className="text-left font-medium text-gray-600">My Account</button>
                        <button onClick={toggleCart} className="text-left font-medium text-gray-600">My Cart ({cartCount})</button>
                     </>
                 ) : (
                     <button onClick={() => handleNavClick('login')} className="text-left font-medium text-gray-600">Login / Register</button>
                 )}
            </div>
        )}

      </div>
    </header>
  );
};

interface FooterProps {
    onOpenPolicy: (policyType: 'privacy' | 'refund' | 'terms') => void;
    onNavigate: (page: string) => void; // Added onNavigate prop
}

export const Footer: React.FC<FooterProps> = ({ onOpenPolicy, onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#c4a5fa] pt-40 pb-16 text-white overflow-hidden font-sans mt-auto">
        {/* Curve Top - Convex (Purple bulges up) */}
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-0">
             <svg className="relative block w-[calc(100%+1.3px)] h-[80px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 80" preserveAspectRatio="none">
                <path d="M0,0 H1200 V80 Q600,20 0,80 Z" fill="#ffffff"></path>
            </svg>
        </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10 flex flex-col items-center">
        
        {/* Main Content: Logo + Links */}
        <div className="flex flex-col md:flex-row items-center justify-center w-full gap-20 md:gap-40 mb-20">
            
            {/* Logo Stamp - Faded and Rotated */}
            <div className="opacity-40 hover:opacity-60 transition-opacity duration-300">
                 <div className="w-56 h-56 rounded-full border-[4px] border-white flex flex-col items-center justify-center p-4 transform -rotate-12 hover:rotate-0 transition-transform duration-500">
                    <div className="text-center text-white scale-110">
                        <div className="uppercase font-black text-sm tracking-[0.25em] mb-3">Simple</div>
                        <PiggyBank className="w-20 h-20 mx-auto stroke-[1.2] mb-3" />
                        <div className="flex justify-center gap-2 mb-3 opacity-60">
                           <div className="w-3 h-3 rounded-full bg-yellow-300 border border-yellow-500/50"></div>
                           <div className="w-3 h-3 rounded-full bg-yellow-300 border border-yellow-500/50"></div>
                           <div className="w-3 h-3 rounded-full bg-yellow-300 border border-yellow-500/50"></div>
                        </div>
                        <div className="uppercase font-black text-sm tracking-[0.25em]">Budgett</div>
                    </div>
                </div>
            </div>

            {/* Links Vertical List */}
            {/* Removed md:text-left to ensure consistent center alignment */}
            <div className="flex flex-col space-y-4 font-bold text-[15px] tracking-wide text-white text-center">
                <button onClick={() => onNavigate('contact')} className="hover:opacity-75 transition">Contact</button>
                <button onClick={() => onOpenPolicy('privacy')} className="hover:opacity-75 transition">Privacy Policy</button>
                <button onClick={() => onOpenPolicy('refund')} className="hover:opacity-75 transition">Refund Policy</button>
                <button onClick={() => onOpenPolicy('terms')} className="hover:opacity-75 transition">Terms of Service</button>
            </div>
        </div>

        {/* Bottom Section: Payment Icons & Copyright */}
        <div className="flex flex-col items-center space-y-8 w-full">
             {/* Payment Icons */}
             <div className="flex flex-wrap justify-center gap-3 opacity-90 scale-90 md:scale-100">
                <PaymentIcon type="amex" />
                <PaymentIcon type="apple" />
                <PaymentIcon type="bancontact" />
                <PaymentIcon type="google" />
                <PaymentIcon type="ideal" />
                <PaymentIcon type="maestro" />
                <PaymentIcon type="mastercard" />
                <PaymentIcon type="paypal" />
                <PaymentIcon type="shop" />
                <PaymentIcon type="unionpay" />
                <PaymentIcon type="visa" />
            </div>

            <p className="text-[10px] font-bold opacity-75 tracking-widest uppercase">© 2025, SimpleBudgett</p>
        </div>
      </div>

       <button 
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 bg-[#b794f4] hover:bg-[#a78bfa] text-white p-3 rounded-full shadow-lg z-50 transition-all hover:-translate-y-1"
        aria-label="Scroll to top"
      >
        <ChevronUp className="w-6 h-6" />
      </button>
    </footer>
  );
};

const PaymentIcon = ({ type }: { type: string }) => {
    // Icons
    let content = <span className="text-[8px] uppercase font-bold">{type}</span>;
    let bg = "bg-white";
    let text = "text-gray-600";
    
    if (type === 'amex') { bg = "bg-[#2566af]"; text = "text-white"; content = <span className="font-bold italic text-[8px] tracking-tighter">AMEX</span>; }
    if (type === 'apple') { bg = "bg-black"; text = "text-white"; content = <div className="flex items-center gap-0.5"><span className="font-bold text-[8px]">Pay</span></div>; }
    if (type === 'google') { bg = "bg-white border"; content = <div className="flex items-center justify-center font-bold text-[8px] text-gray-600"><span className="text-blue-500 text-[10px] mr-0.5">G</span>Pay</div>; }
    if (type === 'visa') { bg = "bg-white border"; text = "text-[#1a1f71]"; content = <span className="font-black italic text-[10px]">VISA</span>; }
    if (type === 'mastercard') { bg = "bg-[#1a1f71]"; content = <div className="flex items-center justify-center"><div className="w-3 h-3 bg-[#eb001b] rounded-full opacity-80"></div><div className="w-3 h-3 bg-[#f79e1b] rounded-full -ml-1.5 opacity-80"></div></div>; }
    if (type === 'maestro') { bg = "bg-white border"; content = <div className="flex items-center justify-center"><div className="w-3 h-3 bg-[#eb001b] rounded-full opacity-80"></div><div className="w-3 h-3 bg-[#003087] rounded-full -ml-1.5 opacity-80"></div></div>; }
    if (type === 'paypal') { bg = "bg-white border"; text = "text-[#003087]"; content = <span className="font-bold italic text-[8px]">PayPal</span>; }
    if (type === 'shop') { bg = "bg-[#5a31f4]"; text = "text-white"; content = <span className="font-bold text-[8px]">shop</span>; }
    if (type === 'unionpay') { bg = "bg-white border"; text = "text-black"; content = <div className="flex flex-col leading-none items-center"><span className="font-bold text-[5px]">UnionPay</span><span className="font-bold text-[5px]">银联</span></div>; }
    if (type === 'bancontact') { bg = "bg-white border"; text = "text-black"; content = <span className="font-bold text-[5px] uppercase">Bancontact</span>; }
    if (type === 'ideal') { bg = "bg-white border"; text = "text-[#cc0066]"; content = <span className="font-black italic text-[8px] lowercase">iDEAL</span>; }


    return (
        <div className={`h-6 w-10 rounded ${bg} ${text} flex items-center justify-center shadow-sm overflow-hidden transform hover:scale-110 transition-transform cursor-pointer`}>
            {content}
        </div>
    );
};