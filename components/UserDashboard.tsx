import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Settings, Package, Download, Loader2 } from 'lucide-react';
import { db } from '../lib/db';
import { Order } from '../types';

export const UserDashboard: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'settings'>('overview');
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Settings Form State
  const [name, setName] = useState(user?.name || '');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatar || '');

  useEffect(() => {
      const fetchOrders = async () => {
          if (user) {
            setIsLoading(true);
            const data = await db.getUserOrders(user.id);
            setOrders(data);
            setIsLoading(false);
          }
      };
      fetchOrders();
  }, [user]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile({ name, avatar: avatarUrl });
    alert('Profile updated successfully!');
  };

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[70vh]">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Sidebar */}
        <div className="md:col-span-1 space-y-6">
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
               <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#e0d4fc] mb-4 shadow-inner">
                   <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
               </div>
               <h3 className="font-bold text-xl text-gray-900">{user.name}</h3>
               <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">{user.role}</p>
           </div>

           <nav className="space-y-2">
               <button 
                 onClick={() => setActiveTab('overview')}
                 className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${activeTab === 'overview' ? 'bg-[#b794f4] text-white shadow-md' : 'bg-white hover:bg-gray-50 text-gray-700'}`}
               >
                   <Package className="w-5 h-5" /> My Orders
               </button>
               <button 
                 onClick={() => setActiveTab('settings')}
                 className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${activeTab === 'settings' ? 'bg-[#b794f4] text-white shadow-md' : 'bg-white hover:bg-gray-50 text-gray-700'}`}
               >
                   <Settings className="w-5 h-5" /> Account Settings
               </button>
           </nav>
        </div>

        {/* Main Content */}
        <div className="md:col-span-3">
           {activeTab === 'overview' && (
               <>
                   <h2 className="text-2xl font-bold text-gray-900 mb-6">Order History</h2>
                   {isLoading ? (
                       <div className="flex justify-center p-12"><Loader2 className="w-8 h-8 animate-spin text-[#b794f4]" /></div>
                   ) : orders.length === 0 ? (
                       <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 min-h-[400px] flex flex-col items-center justify-center text-center">
                           <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                               <Package className="w-10 h-10 text-gray-400" />
                           </div>
                           <h2 className="text-2xl font-bold text-gray-900 mb-2">No orders yet</h2>
                           <p className="text-gray-500 max-w-md">Once you make a purchase, your digital downloads and invoices will appear here.</p>
                           <button className="mt-6 bg-[#b794f4] text-white px-6 py-2 rounded-lg font-bold shadow-lg hover:shadow-xl transition">
                               Browse Templates
                           </button>
                       </div>
                   ) : (
                       <div className="space-y-6">
                           {orders.map(order => (
                               <div key={order.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                                   <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                                       <div>
                                           <span className="text-xs text-gray-500 uppercase tracking-wide font-bold">Order Placed</span>
                                           <p className="text-sm font-medium text-gray-900">{new Date(order.date).toLocaleDateString()}</p>
                                       </div>
                                       <div>
                                           <span className="text-xs text-gray-500 uppercase tracking-wide font-bold">Total</span>
                                           <p className="text-sm font-medium text-[#b794f4]">Rs.{order.total.toFixed(2)}</p>
                                       </div>
                                       <div>
                                           <span className="text-xs text-gray-500 uppercase tracking-wide font-bold">Order ID</span>
                                           <p className="text-sm font-medium text-gray-900 break-all">{order.id}</p>
                                       </div>
                                   </div>
                                   <div className="p-6">
                                       {order.items.map((item, idx) => (
                                           <div key={idx} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4 last:mb-0">
                                               <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden border border-gray-200 shrink-0">
                                                   <img src={item.product.images[0]} alt={item.product.title} className="w-full h-full object-cover" />
                                               </div>
                                               <div className="flex-1">
                                                   <h4 className="font-bold text-gray-900">{item.product.title}</h4>
                                                   <div className="flex flex-wrap gap-2 mt-1">
                                                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">Completed</span>
                                                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">Digital Download</span>
                                                   </div>
                                               </div>
                                               <button className="flex items-center gap-2 text-[#b794f4] font-bold text-sm hover:underline w-full sm:w-auto justify-center sm:justify-start">
                                                   <Download className="w-4 h-4" /> Download
                                               </button>
                                           </div>
                                       ))}
                                   </div>
                               </div>
                           ))}
                       </div>
                   )}
               </>
           )}

           {activeTab === 'settings' && (
               <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                   <h2 className="text-2xl font-bold text-gray-900 mb-6">Account Settings</h2>
                   <form className="space-y-6 max-w-lg" onSubmit={handleUpdateProfile}>
                       <div>
                           <label className="block text-sm font-medium text-gray-700 mb-2">Display Name</label>
                           <input 
                              type="text" 
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              className="w-full p-3 border border-gray-300 bg-white text-gray-900 rounded-lg focus:ring-2 focus:ring-[#b794f4] focus:border-transparent outline-none transition"
                           />
                       </div>
                       
                       <div>
                           <label className="block text-sm font-medium text-gray-700 mb-2">Avatar URL</label>
                           <div className="flex flex-col sm:flex-row gap-4">
                               <input 
                                  type="text" 
                                  value={avatarUrl}
                                  onChange={(e) => setAvatarUrl(e.target.value)}
                                  placeholder="https://..."
                                  className="flex-1 p-3 border border-gray-300 bg-white text-gray-900 rounded-lg focus:ring-2 focus:ring-[#b794f4] focus:border-transparent outline-none transition"
                               />
                               <div className="w-12 h-12 rounded-lg bg-gray-100 border border-gray-200 overflow-hidden flex-shrink-0 hidden sm:block">
                                   {avatarUrl && <img src={avatarUrl} alt="Preview" className="w-full h-full object-cover" />}
                               </div>
                           </div>
                           <p className="text-xs text-gray-500 mt-1">Paste a link to an image (e.g. from Unsplash or Imgur)</p>
                       </div>

                       <div className="pt-4 border-t border-gray-100">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                            <input 
                                type="email" 
                                value={user.email} 
                                disabled 
                                className="w-full p-3 border border-gray-200 bg-gray-50 rounded-lg text-gray-500 cursor-not-allowed"
                            />
                            <p className="text-xs text-gray-400 mt-1">Email cannot be changed.</p>
                       </div>

                       <button type="submit" className="w-full sm:w-auto bg-[#b794f4] hover:bg-[#9f7aea] text-white px-8 py-3 rounded-lg font-bold shadow-md transition transform hover:-translate-y-0.5">
                           Save Changes
                       </button>
                   </form>
               </div>
           )}
        </div>
      </div>
    </div>
  );
};