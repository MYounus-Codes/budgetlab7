import React from 'react';

export type Role = 'user' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  avatar?: string;
  createdAt: string;
  password?: string;
}

export interface Product {
  id: string;
  title: string;
  category: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  images: string[];
  description: string;
}

export interface Review {
  id: number;
  author: string;
  timeAgo: string;
  avatar: string;
  text: string;
  likes: number;
  comments: number;
  shares: number;
}

export interface ProductReview {
  id: string;
  productId?: string;
  author: string;
  email?: string; // Private, not for display
  verified: boolean;
  date: string;
  rating: number;
  title: string;
  content: string;
  images?: string[]; // Optional user uploaded images
}

export interface UpsellItem {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  icon: React.ReactNode;
}

export interface CartItem {
  cartId: string;
  product: Product;
  selectedUpsells: UpsellItem[];
}

export interface Order {
  id: string;
  userId: string;
  date: string;
  total: number;
  items: CartItem[];
  status: 'completed' | 'processing';
}