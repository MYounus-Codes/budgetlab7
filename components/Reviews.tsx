import React, { useState, useEffect } from 'react';
import { ThumbsUp, MessageCircle, Share2, Heart, Check, X, Instagram, Youtube, Video, Star, Upload, Loader2 } from 'lucide-react';
import { Review, ProductReview } from '../types';
import { db } from '../lib/db';

// Mock Data for Facebook Slider (Keep as is for visual)
const fbReviews: Review[] = [
  { id: 1, author: 'Emily Carter', timeAgo: '12h ago', avatar: 'https://picsum.photos/id/64/50/50', text: "This household budget completely changed the way I think about money! I finally know where my expenses are going, and I managed to save my first 1000 PLN! The template is very clear and easy to use. I recommend it to everyone!", likes: 590, comments: 10, shares: 0 },
  { id: 2, author: 'Sophia Reynolds', timeAgo: '3d ago', avatar: 'https://picsum.photos/id/65/50/50', text: "The savings planners are amazing! I always struggled with consistency, but now tracking my progress is truly satisfying. Bonus points for the minimalist design and clear instructions!", likes: 390, comments: 26, shares: 0 },
  { id: 3, author: 'Olivia Brooks', timeAgo: 'May 02 at 11:31', avatar: 'https://picsum.photos/id/91/50/50', text: "I love savings challenges! They're fun, motivating, and they really work. Thanks to them, I've built my first emergency fund and no longer live paycheck to paycheck! I recommend them to everyone.", likes: 981, comments: 89, shares: 0 },
  { id: 4, author: 'Chloe Anderson', timeAgo: 'May 4 at 20:20', avatar: 'https://picsum.photos/id/103/50/50', text: "Thanks to the debt repayment tracker, I can finally see real progress. The visual aspect is super motivating! In just 3 months, I've paid off more than I did all of last year! <3", likes: 651, comments: 4, shares: 0 },
];

export const StatsSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
       <div className="max-w-4xl mx-auto px-4 space-y-12">
          <h2 className="text-3xl font-extrabold text-center mb-16">Our customers:</h2>
          
          <div className="space-y-8">
            <div className="flex items-center gap-8">
                <div className="relative w-24 h-24 flex-shrink-0 flex items-center justify-center rounded-full border-8 border-brand-light">
                   <span className="text-xl font-bold text-brand-accent">94%</span>
                   <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 36 36">
                       <path className="text-brand-accent" strokeDasharray="94, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                   </svg>
                </div>
                <p className="text-gray-700 font-medium">Stopped spending money on unnecessary things and broke bad shopping habits</p>
            </div>

            <div className="flex items-center gap-8">
                <div className="relative w-24 h-24 flex-shrink-0 flex items-center justify-center rounded-full border-8 border-brand-light">
                   <span className="text-xl font-bold text-brand-accent">93%</span>
                    <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 36 36">
                       <path className="text-brand-accent" strokeDasharray="93, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                   </svg>
                </div>
                <p className="text-gray-700 font-medium">Noticed an increase in savings every month after paying their bills</p>
            </div>

            <div className="flex items-center gap-8">
                <div className="relative w-24 h-24 flex-shrink-0 flex items-center justify-center rounded-full border-8 border-brand-light">
                   <span className="text-xl font-bold text-brand-accent">90%</span>
                   <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 36 36">
                       <path className="text-brand-accent" strokeDasharray="90, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                   </svg>
                </div>
                <p className="text-gray-700 font-medium">Learned how to manage their bills and understood how budgeting works</p>
            </div>
          </div>
       </div>
    </section>
  );
};

export const FacebookReviews: React.FC = () => {
  return (
    <section className="bg-brand-accent py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-white text-3xl md:text-4xl font-extrabold text-center mb-12">Customer comments from Facebook</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {fbReviews.map((review) => (
               <div key={review.id} className="bg-white rounded-xl shadow-lg p-4 flex flex-col justify-between">
                   <div>
                       <div className="flex items-start justify-between mb-3">
                           <div className="flex items-center gap-3">
                               <img src={review.avatar} alt={review.author} className="w-10 h-10 rounded-full" />
                               <div>
                                   <h4 className="font-bold text-gray-900 text-sm">{review.author}</h4>
                                   <p className="text-xs text-gray-500">{review.timeAgo}</p>
                               </div>
                           </div>
                           <div className="text-gray-400 text-xl leading-none">...</div>
                       </div>
                       <p className="text-sm text-gray-800 mb-4">{review.text}</p>
                   </div>
                   
                   <div>
                       <div className="flex items-center justify-between text-xs text-gray-500 mb-2 border-b pb-2">
                           <div className="flex items-center gap-1">
                               <div className="flex -space-x-1">
                                  <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center z-10 border border-white">
                                    <ThumbsUp className="w-2 h-2 text-white fill-current" />
                                  </div>
                                  <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center border border-white">
                                    <Heart className="w-2 h-2 text-white fill-current" />
                                  </div>
                               </div>
                               <span>{review.likes}</span>
                           </div>
                           <div className="flex gap-3">
                               <span>{review.comments} comments</span>
                               {review.shares > 0 && <span>{review.shares} shares</span>}
                           </div>
                       </div>
                       <div className="flex justify-between px-2 pt-1">
                           <button className="flex items-center gap-2 text-gray-500 text-sm hover:bg-gray-50 px-4 py-1 rounded"><ThumbsUp className="w-4 h-4" /> Like</button>
                           <button className="flex items-center gap-2 text-gray-500 text-sm hover:bg-gray-50 px-4 py-1 rounded"><MessageCircle className="w-4 h-4" /> Comment</button>
                           <button className="flex items-center gap-2 text-gray-500 text-sm hover:bg-gray-50 px-4 py-1 rounded"><Share2 className="w-4 h-4" /> Share</button>
                       </div>
                   </div>
               </div>
           ))}
        </div>
      </div>
    </section>
  );
};

export const ComparisonTable: React.FC = () => {
    return (
        <section className="py-20 bg-white relative">
             <div className="max-w-2xl mx-auto px-4">
                <div className="flex justify-between items-end mb-8 px-8">
                     <div className="flex flex-col items-center">
                         <div className="w-16 h-16 bg-brand-light/30 rounded-full flex items-center justify-center border border-brand-light mb-2">
                            <span className="text-[0.5rem] font-bold text-brand-accent uppercase text-center">Simple<br/>Budgett</span>
                         </div>
                     </div>
                     <h3 className="text-xl font-bold mb-4">Others</h3>
                </div>

                <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                    {/* Header Row */}
                    <div className="flex bg-brand-accent/50 text-white font-bold">
                         <div className="flex-1 py-4 px-6 text-left"></div>
                         <div className="w-20 py-4 text-center"></div>
                         <div className="w-20 py-4 text-center"></div>
                    </div>
                    {/* Rows */}
                    {[
                        { label: 'Save more', yes: true },
                        { label: 'Easy in use', yes: true },
                        { label: 'Free Shipping', yes: true },
                    ].map((row, i) => (
                        <div key={i} className={`flex items-center border-b border-gray-100 last:border-0 ${i % 2 === 0 ? 'bg-brand-light/30' : 'bg-white'}`}>
                            <div className="flex-1 py-4 px-6 text-white font-medium bg-brand-accent/60">{row.label}</div>
                            <div className="w-24 py-4 flex justify-center bg-white border-l border-gray-100">
                                <Check className="w-5 h-5 text-green-500" />
                            </div>
                            <div className="w-24 py-4 flex justify-center bg-white border-l border-gray-100">
                                <X className="w-5 h-5 text-black" />
                            </div>
                        </div>
                    ))}
                </div>
             </div>

             <div className="text-center mt-20">
                 <h3 className="text-3xl font-extrabold mb-6">You can find us on:</h3>
                 <div className="flex justify-center gap-8">
                     <div className="p-3 bg-white shadow-lg rounded-xl hover:scale-110 transition cursor-pointer text-pink-500">
                         <Instagram className="w-8 h-8" />
                     </div>
                     <div className="p-3 bg-white shadow-lg rounded-xl hover:scale-110 transition cursor-pointer text-red-500">
                         <Youtube className="w-8 h-8" />
                     </div>
                     <div className="p-3 bg-white shadow-lg rounded-xl hover:scale-110 transition cursor-pointer text-black">
                         <Video className="w-8 h-8" /> {/* TikTok proxy */}
                     </div>
                 </div>
             </div>
        </section>
    )
}

export const DetailedReviews: React.FC = () => {
    const [reviews, setReviews] = useState<ProductReview[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    
    // Write Review Form State
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [hoverRating, setHoverRating] = useState(0);
    const [formData, setFormData] = useState({
        rating: 5,
        title: '',
        content: '',
        name: '',
        email: ''
    });

    useEffect(() => {
        const fetchReviews = async () => {
            setIsLoading(true);
            const data = await db.getReviews();
            setReviews(data);
            setIsLoading(false);
        };
        fetchReviews();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        if (!formData.name || !formData.title || !formData.content) {
            alert("Please fill in all required fields.");
            setIsSubmitting(false);
            return;
        }

        const success = await db.addReview({
            author: formData.name,
            email: formData.email,
            verified: false,
            date: new Date().toLocaleDateString('en-US'),
            rating: formData.rating,
            title: formData.title,
            content: formData.content,
            images: [],
            productId: 'prod-1' // Default product ID
        });

        if (success) {
            // Refresh reviews
            const newReviews = await db.getReviews();
            setReviews(newReviews);
            
            // Reset form
            setFormData({ rating: 5, title: '', content: '', name: '', email: '' });
            setIsFormOpen(false);
        } else {
            alert("Failed to submit review. Please try again.");
        }
        setIsSubmitting(false);
    };

    return (
        <section className="py-20 bg-white border-t border-gray-100">
            <div className="max-w-5xl mx-auto px-4">
                <h3 className="text-2xl font-bold text-center mb-10 text-gray-900">Customer Reviews</h3>

                {/* Rating Header */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
                    <div className="flex items-center gap-4">
                         <div className="flex gap-1 text-[#b794f4]">
                            {[...Array(5)].map((_,i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                         </div>
                         <div className="text-sm text-gray-600">
                             <span className="font-bold text-black">4.92 out of 5</span><br/>
                             Based on {reviews.length + 24} reviews
                         </div>
                    </div>

                    <div className="flex-1 max-w-xs w-full text-xs space-y-1">
                        {[5,4,3,2,1].map((stars, i) => (
                             <div key={stars} className="flex items-center gap-2">
                                 <div className="flex gap-0.5 text-[#b794f4] w-20">
                                     {[...Array(5)].map((_, s) => <Star key={s} className={`w-3 h-3 ${s < stars ? 'fill-current' : 'text-gray-300 fill-gray-300'}`} />)}
                                 </div>
                                 <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                                     <div className="h-full bg-[#b794f4]" style={{ width: i === 0 ? '92%' : i === 1 ? '8%' : '0%' }}></div>
                                 </div>
                                 <span className="w-4 text-right text-gray-400">{i === 0 ? 22 : i === 1 ? 2 : 0}</span>
                             </div>
                        ))}
                    </div>
                    
                    <button 
                        onClick={() => setIsFormOpen(!isFormOpen)}
                        className="bg-[#b794f4] hover:bg-[#9f7aea] text-white font-bold py-2 px-8 rounded shadow transition"
                    >
                        Write a review
                    </button>
                </div>

                {/* WRITE REVIEW FORM */}
                {isFormOpen && (
                    <div className="mb-12 bg-white rounded-xl shadow-lg border border-gray-100 p-8 animate-slideDown">
                        <div className="text-center mb-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Write a review</h3>
                            <div className="flex flex-col items-center gap-1">
                                <span className="text-sm text-gray-500 font-medium">Rating</span>
                                <div className="flex gap-1 cursor-pointer">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star 
                                            key={star}
                                            className={`w-6 h-6 transition-colors ${
                                                star <= (hoverRating || formData.rating) 
                                                ? 'text-[#b794f4] fill-[#b794f4]' // Outline matches fill
                                                : 'text-[#b794f4] fill-transparent' // Outline purple, empty fill
                                            }`}
                                            onMouseEnter={() => setHoverRating(star)}
                                            onMouseLeave={() => setHoverRating(0)}
                                            onClick={() => setFormData({...formData, rating: star})}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Review Title (100)</label>
                                <input 
                                    type="text" 
                                    placeholder="Give your review a title"
                                    className="w-full p-3 border border-[#b794f4] rounded-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#b794f4]"
                                    maxLength={100}
                                    value={formData.title}
                                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Review content</label>
                                <textarea 
                                    placeholder="Start writing here..."
                                    rows={4}
                                    className="w-full p-3 border border-gray-200 rounded-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#b794f4] resize-none"
                                    value={formData.content}
                                    onChange={(e) => setFormData({...formData, content: e.target.value})}
                                    required
                                />
                            </div>

                            <div className="flex flex-col items-center">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Picture/Video (optional)</label>
                                <div className="w-24 h-24 border border-gray-300 flex items-center justify-center cursor-pointer hover:bg-gray-50 transition">
                                    <Upload className="w-8 h-8 text-gray-500" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Display name (displayed publicly like <span className="text-[#b794f4]">John Smith</span> )</label>
                                <input 
                                    type="text" 
                                    placeholder="Display name"
                                    className="w-full p-3 border border-gray-200 rounded-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#b794f4]"
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
                                <input 
                                    type="email" 
                                    placeholder="Your email address"
                                    className="w-full p-3 border border-gray-200 rounded-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#b794f4]"
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    required
                                />
                            </div>

                            <p className="text-xs text-center text-gray-500 max-w-lg mx-auto leading-relaxed">
                                How we use your data: We'll only contact you about the review you left, and only if necessary. By submitting your review, you agree to Judge.me's terms, privacy and content policies.
                            </p>

                            <div className="flex gap-4 pt-2">
                                <button 
                                    type="button" 
                                    onClick={() => setIsFormOpen(false)}
                                    className="flex-1 py-3 border border-[#b794f4] text-[#b794f4] font-bold rounded-sm hover:bg-purple-50 transition"
                                >
                                    Cancel review
                                </button>
                                <button 
                                    type="submit" 
                                    disabled={isSubmitting}
                                    className="flex-1 py-3 bg-[#6b2c91] text-white font-bold rounded-sm hover:bg-[#5a247a] transition disabled:opacity-70 flex items-center justify-center"
                                >
                                    {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Submit Review'}
                                </button>
                            </div>
                        </form>
                    </div>
                )}
                
                <div className="mb-8 border-b pb-4 flex justify-end">
                     <select className="text-sm border-none bg-transparent text-gray-500 cursor-pointer focus:ring-0">
                         <option>Most Recent</option>
                         <option>Highest Rating</option>
                         <option>Lowest Rating</option>
                     </select>
                </div>

                <div className="space-y-12">
                     {isLoading ? (
                         <div className="flex justify-center p-8"><Loader2 className="w-8 h-8 animate-spin text-[#b794f4]" /></div>
                     ) : reviews.length === 0 ? (
                         <p className="text-center text-gray-500 italic">No reviews yet. Be the first to write one!</p>
                     ) : (
                         reviews.map((review) => (
                             <div key={review.id} className="border-b border-gray-100 pb-8 last:border-0">
                                 <div className="flex justify-between items-start mb-2">
                                     <div className="flex gap-1 text-[#b794f4]">
                                         {[...Array(5)].map((_,i) => <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-gray-300 fill-gray-300'}`} />)}
                                     </div>
                                     <span className="text-xs text-gray-400">{review.date}</span>
                                 </div>
                                 
                                 <div className="flex items-center gap-2 mb-2">
                                     <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-xs font-bold uppercase">
                                         {review.author.charAt(0)}
                                     </div>
                                     <span className="text-sm font-medium text-gray-600">{review.author}</span>
                                     {review.verified && <span className="text-[10px] bg-gray-800 text-white px-1.5 py-0.5 rounded">Verified</span>}
                                 </div>

                                 <h4 className="font-bold text-gray-900 mb-1">{review.title}</h4>
                                 <p className="text-gray-600 text-sm leading-relaxed">{review.content}</p>
                             </div>
                         ))
                     )}
                </div>

                <div className="flex justify-center mt-12 gap-4 text-gray-400 text-sm">
                    <span className="font-bold text-black">1</span>
                    <span className="cursor-pointer hover:text-black">2</span>
                    <span className="cursor-pointer hover:text-black">3</span>
                    <span className="cursor-pointer hover:text-black">&gt;</span>
                    <span className="cursor-pointer hover:text-black">&gt;|</span>
                </div>
            </div>
        </section>
    );
}