import { User, Product, Order, CartItem, ProductReview } from '../types';
import { supabase } from './supabase';

/*
  --- SUPABASE SQL SETUP ---
  Run the following SQL in your Supabase SQL Editor to create the required tables.

  -- 1. Create Tables
  create table if not exists users (
    id text primary key,
    email text unique not null,
    name text,
    role text,
    avatar text,
    "createdAt" text,
    password text
  );

  -- MIGRATION: If you already have a users table without password, run this:
  -- alter table users add column if not exists password text;

  create table if not exists products (
    id text primary key,
    title text,
    category text,
    price numeric,
    "originalPrice" numeric,
    rating numeric,
    "reviewCount" integer,
    images jsonb,
    description text
  );

  create table if not exists orders (
    id text primary key,
    "userId" text,
    date text,
    total numeric,
    items jsonb,
    status text
  );

  create table if not exists reviews (
    id uuid default gen_random_uuid() primary key,
    "productId" text,
    author text,
    email text,
    verified boolean default false,
    date text,
    rating numeric,
    title text,
    content text,
    images jsonb
  );

  -- 2. ENABLE PUBLIC ACCESS
  alter table products enable row level security;
  create policy "Public Read Products" on products for select using (true);
  create policy "Public Insert Products" on products for insert with check (true);
  create policy "Public Update Products" on products for update using (true);
  create policy "Public Delete Products" on products for delete using (true);

  alter table users enable row level security;
  create policy "Public Read Users" on users for select using (true);
  create policy "Public Insert Users" on users for insert with check (true);
  create policy "Public Update Users" on users for update using (true);

  alter table orders enable row level security;
  create policy "Public Read Orders" on orders for select using (true);
  create policy "Public Insert Orders" on orders for insert with check (true);

  alter table reviews enable row level security;
  create policy "Public Read Reviews" on reviews for select using (true);
  create policy "Public Insert Reviews" on reviews for insert with check (true);
*/

const CURRENT_USER_ID_KEY = 'simplebudgett_current_user_id';
const LOCAL_STORAGE_REVIEWS_KEY = 'simplebudgett_reviews';

// --- INITIAL DATA SEEDING ---
const DEFAULT_PRODUCT: Product = {
  id: 'prod-1',
  title: 'Budget for Families & Couples Excel Sheet Template',
  category: 'Budgeting',
  price: 0,
  originalPrice: 14400,
  rating: 5,
  reviewCount: 1035,
  images: [
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1000&auto=format&fit=crop",
    "https://picsum.photos/id/20/800/800",
    "https://picsum.photos/id/26/800/800",
    "https://picsum.photos/id/48/800/800",
    "https://picsum.photos/id/180/800/800"
  ],
  description: "The ultimate budgeting tool for families and couples to track finances together."
};

const MOCK_REVIEWS: ProductReview[] = [
    {
        id: 'rev-1',
        author: 'Sarah Jenkins',
        verified: true,
        date: '5/12/2024',
        rating: 5,
        title: 'Life changing template!',
        content: 'I never thought I could be this organized. The spreadsheet is so easy to use and looks beautiful.',
        productId: 'prod-1'
    },
    {
        id: 'rev-2',
        author: 'Mike Ross',
        verified: true,
        date: '5/10/2024',
        rating: 5,
        title: 'Great for couples',
        content: 'My wife and I use this every week. It really helped us align our saving goals.',
        productId: 'prod-1'
    }
];

export const db = {
  // --- USERS ---

  getUsers: async (): Promise<User[]> => {
    try {
        const { data, error } = await supabase.from('users').select('*');
        if (error) throw error;
        return data || [];
    } catch (e) {
        return [];
    }
  },
  
  saveUser: async (user: User) => {
    try {
        const { error } = await supabase.from('users').upsert(user);
        
        if (error) {
            // Handle schema mismatch error (e.g., if password column is missing in DB)
            if (error.message && (error.message.includes('password') || error.message.includes('schema'))) {
                console.warn("Database schema mismatch: 'password' column might be missing. Attempting to save user without password. Please run: 'alter table users add column if not exists password text;' in your Supabase SQL Editor.");
                const { password, ...userWithoutPassword } = user;
                const { error: retryError } = await supabase.from('users').upsert(userWithoutPassword);
                if (retryError) console.error('Retry failed:', retryError.message);
                return;
            }
            console.error('Error saving user:', error.message);
        }
    } catch (e) { console.error(e) }
  },

  findUserByEmail: async (email: string): Promise<User | undefined> => {
    try {
        const { data, error } = await supabase.from('users').select('*').eq('email', email).single();
        
        if (error) {
            // PGRST116: Row not found (this is normal for new users)
            if (error.code === 'PGRST116') return undefined;
            return undefined;
        }
        return data;
    } catch (e) {
        return undefined;
    }
  },

  // --- PRODUCTS ---

  getProducts: async (): Promise<Product[]> => {
    try {
        const { data, error } = await supabase.from('products').select('*');
        
        if (error) throw error;
        
        if (!data || data.length === 0) {
             // Attempt seed but assume it might fail if network is down, so ignore error
            // Use INSERT here to avoid unintentionally overwriting existing rows via upsert.
            try {
                await supabase.from('products').insert(DEFAULT_PRODUCT);
            } catch (e) {
                // ignore seed failure
            }
            return [DEFAULT_PRODUCT];
        }

        return data.map((p: any) => ({
            ...p,
            price: Number(p.price),
            originalPrice: Number(p.originalPrice),
            reviewCount: Number(p.reviewCount),
            rating: Number(p.rating),
            images: Array.isArray(p.images) ? p.images : []
        }));
    } catch (e) {
        // Return default product on error to prevent app crash
        return [DEFAULT_PRODUCT];
    }
  },

    // Inserts a new product. Use `updateProduct` to modify existing products.
    saveProduct: async (product: Product) => {
        try {
                const { error } = await supabase.from('products').insert(product);
                if (error) console.error('Error inserting product:', error.message);
        } catch (e) { console.error(e) }
    },

    // Update an existing product by id
    updateProduct: async (id: string, updates: Partial<Product>) => {
        try {
                const { error } = await supabase.from('products').update(updates).eq('id', id);
                if (error) console.error('Error updating product:', error.message);
        } catch (e) { console.error(e) }
    },

  // Deletes a product by id. Returns an object with success flag and optional error message.
  deleteProduct: async (id: string): Promise<{ ok: boolean; error?: string }> => {
     try {
         const res: any = await supabase.from('products').delete().eq('id', id);
         const { data, error } = res;
         if (error) {
             console.error('Error deleting product:', error.message || JSON.stringify(error));
             return { ok: false, error: error.message || JSON.stringify(error) };
         }
         // If no rows were deleted, data may be empty; surface that as an error
         if (!data || (Array.isArray(data) && data.length === 0)) {
             const msg = 'No rows were deleted (possible RLS or missing row).';
             console.warn(msg);
             return { ok: false, error: msg };
         }
         return { ok: true };
     } catch (e: any) {
         console.error('Exception deleting product:', e?.message ?? String(e));
         return { ok: false, error: e?.message ?? String(e) };
     }
  },

  // --- REVIEWS ---

  getReviews: async (productId?: string): Promise<ProductReview[]> => {
      // 1. Load from Local Storage (Offline support)
      const localStr = localStorage.getItem(LOCAL_STORAGE_REVIEWS_KEY);
      let localReviews: ProductReview[] = localStr ? JSON.parse(localStr) : [];

      try {
          // 2. Try DB
          const { data, error } = await supabase.from('reviews').select('*').order('date', { ascending: false });
          if (error) throw error;
          
          if (data && data.length > 0) {
            return data.map((r: any) => ({
                ...r,
                rating: Number(r.rating)
            }));
          }
      } catch (e) {
          // Fallback: If DB fails or is empty, combine Local + Mock
          // Note: In a real app we might not mix mock data, but for a clone it helps visualization
          if (localReviews.length === 0 && !localStorage.getItem(LOCAL_STORAGE_REVIEWS_KEY)) {
              return MOCK_REVIEWS;
          }
      }
      return localReviews.length > 0 ? localReviews : MOCK_REVIEWS;
  },

  addReview: async (review: Omit<ProductReview, 'id'>): Promise<boolean> => {
      // Create Review Object
      const newReview = { ...review, id: 'rev-' + Math.random().toString(36).substr(2, 9) };
      
      // 1. Save to LocalStorage (Always works)
      const localStr = localStorage.getItem(LOCAL_STORAGE_REVIEWS_KEY);
      const localReviews = localStr ? JSON.parse(localStr) : [];
      localStorage.setItem(LOCAL_STORAGE_REVIEWS_KEY, JSON.stringify([newReview, ...localReviews]));

      try {
          // 2. Try saving to DB
          const { error } = await supabase.from('reviews').insert(review);
          if (error) throw error;
          return true;
      } catch (e) {
          // Return true because we successfully saved locally
          return true;
      }
  },

  // --- ORDERS ---

  getOrders: async (): Promise<Order[]> => {
    try {
        const { data, error } = await supabase.from('orders').select('*');
        if (error) throw error;
        return (data || []).map((o: any) => ({
            ...o,
            total: Number(o.total)
        }));
    } catch (e) { return [] }
  },

  getUserOrders: async (userId: string): Promise<Order[]> => {
      try {
          const { data, error } = await supabase
            .from('orders')
            .select('*')
            .eq('userId', userId)
            .order('date', { ascending: false });
          
          if (error) throw error;
          return (data || []).map((o: any) => ({
            ...o,
            total: Number(o.total)
          }));
      } catch (e) { return [] }
  },

  createOrder: async (userId: string, items: CartItem[], total: number): Promise<Order | null> => {
      const newOrder: Order = {
          id: 'ord-' + Math.random().toString(36).substr(2, 9),
          userId,
          date: new Date().toISOString(),
          items,
          total,
          status: 'completed'
      };
      
      try {
          const { error } = await supabase.from('orders').insert(newOrder);
          if (error) return newOrder; // Return order anyway (optimistic)
          return newOrder;
      } catch (e) {
          return newOrder;
      }
  },

  // --- SESSION ---
  
  setCurrentUserSession: (userId: string | null) => {
    if (userId) {
        localStorage.setItem(CURRENT_USER_ID_KEY, userId);
    } else {
        localStorage.removeItem(CURRENT_USER_ID_KEY);
    }
  },

  getSessionUserId: (): string | null => {
      return localStorage.getItem(CURRENT_USER_ID_KEY);
  },
  
  getUserById: async (id: string): Promise<User | null> => {
      try {
          const { data, error } = await supabase.from('users').select('*').eq('id', id).single();
          if (error) return null;
          return data;
      } catch (e) {
          return null;
      }
  }
};