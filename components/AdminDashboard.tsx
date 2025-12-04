import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/db';
import { Product, Order } from '../types';
import { Plus, Trash2, Layout, Upload, DollarSign, ShoppingBag, Loader2 } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [view, setView] = useState<'list' | 'create' | 'orders'>('list');
  const [isLoading, setIsLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState<Partial<Product>>({
    title: '',
    price: 0,
    originalPrice: 0,
    images: [''],
    description: '',
    rating: 5,
    reviewCount: 0,
  });

  useEffect(() => {
    const loadData = async () => {
        setIsLoading(true);
        if (view === 'orders') {
            const data = await db.getOrders();
            setOrders(data);
        } else {
            const data = await db.getProducts();
            setProducts(data);
        }
        setIsLoading(false);
    };
    loadData();
  }, [view]);

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this template?")) {
                setIsLoading(true);
                try {
                    // Prefer server-side delete via our protected endpoint (vercel).
                    const resp = await fetch('/api/delete-product', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ id, userId: user?.id })
                    });

                    if (resp.ok) {
                        const json = await resp.json();
                        if (!json.ok) {
                            // Server returned no-ok
                            alert('Delete failed: ' + (json.error || JSON.stringify(json)));
                        }
                    } else {
                        // If serverless endpoint isn't available (local dev) or returned an error,
                        // attempt a client-side delete as a fallback.
                        const text = await resp.text();
                        console.warn('Server delete failed, falling back to client delete. server response:', resp.status, text);
                        const fallback = await db.deleteProduct(id);
                        if (!fallback.ok) {
                            alert('Failed to delete template. Details: ' + (fallback.error || 'unknown'));
                        }
                    }
                } catch (e: any) {
                    console.warn('Server delete request failed, falling back to client delete:', e?.message ?? e);
                    const fallback = await db.deleteProduct(id);
                    if (!fallback.ok) {
                        alert('Failed to delete template. Details: ' + (fallback.error || 'unknown'));
                    }
                }

                const data = await db.getProducts();
                setProducts(data);
                setIsLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.images?.[0]) {
        alert("Please fill in required fields");
        return;
    }

    const newProduct: Product = {
        id: Math.random().toString(36).substr(2, 9),
        title: formData.title!,
        category: 'Template',
        price: Number(formData.price),
        originalPrice: Number(formData.originalPrice),
        rating: 5,
        reviewCount: Number(formData.reviewCount) || 0,
        images: formData.images!.filter(i => i.length > 0),
        description: formData.description || "No description",
    };

    setIsLoading(true);
    await db.saveProduct(newProduct);
    alert("Template added successfully!");
    setView('list');
    setFormData({ title: '', price: 0, originalPrice: 0, images: [''], description: '', rating: 5, reviewCount: 0 });
    setIsLoading(false);
  };

  const handleImageChange = (index: number, val: string) => {
      const newImages = [...(formData.images || [])];
      newImages[index] = val;
      setFormData({ ...formData, images: newImages });
  };

  const addImageField = () => {
      setFormData({ ...formData, images: [...(formData.images || []), ''] });
  };

  if (!user || user.role !== 'admin') return <div className="p-10 text-center">Access Denied</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[70vh]">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
          <h1 className="text-3xl font-extrabold text-gray-900">Admin Dashboard</h1>
          <div className="flex flex-wrap gap-2 justify-center w-full md:w-auto">
               <button 
                onClick={() => setView('list')}
                className={`px-4 py-2 rounded-lg font-bold transition flex-grow md:flex-grow-0 ${view === 'list' ? 'bg-gray-800 text-white' : 'bg-white hover:bg-gray-100 border border-gray-200'}`}
               >
                   Templates
               </button>
               <button 
                onClick={() => setView('orders')}
                className={`px-4 py-2 rounded-lg font-bold transition flex-grow md:flex-grow-0 ${view === 'orders' ? 'bg-gray-800 text-white' : 'bg-white hover:bg-gray-100 border border-gray-200'}`}
               >
                   Sales
               </button>
               <button 
                onClick={() => setView('create')}
                className={`px-4 py-2 rounded-lg font-bold transition flex-grow md:flex-grow-0 ${view === 'create' ? 'bg-gray-800 text-white' : 'bg-white hover:bg-gray-100 border border-gray-200'}`}
               >
                   <Plus className="inline w-4 h-4 mr-1" /> Add
               </button>
          </div>
      </div>

      {isLoading && view !== 'create' ? (
          <div className="flex justify-center p-12"><Loader2 className="w-8 h-8 animate-spin text-[#b794f4]" /></div>
      ) : (
          <>
            {view === 'list' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map(product => (
                        <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group">
                            <div className="aspect-video bg-gray-100 relative overflow-hidden">
                                <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                                    <button 
                                        onClick={() => handleDelete(product.id)}
                                        className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                            <div className="p-4">
                                <h3 className="font-bold text-gray-900 line-clamp-1">{product.title}</h3>
                                <div className="flex justify-between mt-2 text-sm">
                                    <span className="text-gray-500">{product.reviewCount} reviews</span>
                                    <span className="font-bold text-[#b794f4]">Rs.{product.price}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                    <div 
                        onClick={() => setView('create')}
                        className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center p-8 cursor-pointer hover:border-[#b794f4] hover:bg-[#e0d4fc]/10 transition h-full min-h-[250px]"
                    >
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-3">
                            <Plus className="w-6 h-6 text-gray-400" />
                        </div>
                        <span className="font-bold text-gray-500">Upload New Template</span>
                    </div>
                </div>
            )}

            {view === 'orders' && (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                                    <DollarSign className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 font-bold uppercase">Total Revenue</p>
                                    <h3 className="text-2xl font-black text-gray-900">Rs.{orders.reduce((acc, curr) => acc + curr.total, 0).toFixed(2)}</h3>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                                    <ShoppingBag className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 font-bold uppercase">Total Orders</p>
                                    <h3 className="text-2xl font-black text-gray-900">{orders.length}</h3>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
                            <h3 className="font-bold text-gray-900">Recent Transactions</h3>
                        </div>
                        {orders.length === 0 ? (
                            <div className="p-8 text-center text-gray-500">No orders yet.</div>
                        ) : (
                            <div className="divide-y divide-gray-100">
                                {orders.map(order => (
                                    <div key={order.id} className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between hover:bg-gray-50 transition gap-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-[#e0d4fc] text-[#b794f4] rounded-full flex items-center justify-center font-bold shrink-0">
                                                {order.items.length}
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900">Order #{order.id}</p>
                                                <p className="text-sm text-gray-500">{new Date(order.date).toLocaleString()} • User ID: {order.userId.substr(0,8)}...</p>
                                            </div>
                                        </div>
                                        <div className="text-left md:text-right w-full md:w-auto pl-14 md:pl-0">
                                            <span className="block font-bold text-[#b794f4]">Rs.{order.total.toFixed(2)}</span>
                                            <span className="inline-block px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full font-bold">Paid</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {view === 'create' && (
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 max-w-3xl mx-auto">
                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-gray-900">
                        <Upload className="w-6 h-6 text-[#b794f4]" /> Upload Template
                    </h2>
                    
                    <form onSubmit={handleCreate} className="space-y-6">
                        <div className="space-y-4">
                            <label className="block font-bold text-gray-700">Template Details</label>
                            <input 
                                className="w-full p-3 border border-gray-300 rounded-lg bg-white text-black placeholder-gray-500 focus:ring-2 focus:ring-[#b794f4] focus:border-transparent outline-none" 
                                placeholder="Template Title" 
                                value={formData.title}
                                onChange={e => setFormData({...formData, title: e.target.value})}
                                required 
                            />
                            <textarea 
                                className="w-full p-3 border border-gray-300 rounded-lg h-32 bg-white text-black placeholder-gray-500 focus:ring-2 focus:ring-[#b794f4] focus:border-transparent outline-none" 
                                placeholder="Description..." 
                                value={formData.description}
                                onChange={e => setFormData({...formData, description: e.target.value})}
                            ></textarea>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Price (Rs)</label>
                                <input 
                                    type="number" 
                                    className="w-full p-3 border border-gray-300 rounded-lg bg-white text-black placeholder-gray-500 focus:ring-2 focus:ring-[#b794f4] focus:border-transparent outline-none" 
                                    value={formData.price}
                                    onChange={e => setFormData({...formData, price: Number(e.target.value)})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Original Price (Rs)</label>
                                <input 
                                    type="number" 
                                    className="w-full p-3 border border-gray-300 rounded-lg bg-white text-black placeholder-gray-500 focus:ring-2 focus:ring-[#b794f4] focus:border-transparent outline-none" 
                                    value={formData.originalPrice}
                                    onChange={e => setFormData({...formData, originalPrice: Number(e.target.value)})}
                                />
                            </div>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Review Count (Fake)</label>
                            <input 
                                type="number" 
                                className="w-full p-3 border border-gray-300 rounded-lg bg-white text-black placeholder-gray-500 focus:ring-2 focus:ring-[#b794f4] focus:border-transparent outline-none" 
                                value={formData.reviewCount}
                                onChange={e => setFormData({...formData, reviewCount: Number(e.target.value)})}
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-gray-700 mb-2">Image URLs</label>
                            <div className="space-y-2">
                                {formData.images?.map((img, idx) => (
                                    <div key={idx} className="flex flex-col sm:flex-row gap-2">
                                        <input 
                                            className="flex-1 p-2 border border-gray-300 rounded-lg text-sm bg-white text-black placeholder-gray-500 focus:ring-2 focus:ring-[#b794f4] focus:border-transparent outline-none" 
                                            placeholder="https://..." 
                                            value={img}
                                            onChange={e => handleImageChange(idx, e.target.value)}
                                        />
                                        {img && <img src={img} alt="prev" className="w-10 h-10 object-cover rounded border hidden sm:block" />}
                                    </div>
                                ))}
                                <button type="button" onClick={addImageField} className="text-sm text-[#b794f4] font-bold hover:underline">+ Add another image</button>
                            </div>
                        </div>

                        <div className="pt-6 border-t flex flex-col sm:flex-row justify-end gap-4">
                            <button type="button" onClick={() => setView('list')} className="px-6 py-3 font-bold text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
                            <button type="submit" disabled={isLoading} className="px-6 py-3 font-bold text-white bg-[#b794f4] hover:bg-[#9f7aea] rounded-lg shadow-lg transform transition hover:-translate-y-0.5 disabled:opacity-70">
                                {isLoading ? 'Uploading...' : 'Upload Product'}
                            </button>
                        </div>
                    </form>
                </div>
            )}
          </>
      )}
    </div>
  );
};