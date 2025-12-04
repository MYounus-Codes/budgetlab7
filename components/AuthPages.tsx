import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Role } from '../types';
import { PiggyBank, ArrowRight, UserCircle, ShieldCheck, Loader2 } from 'lucide-react';

interface AuthPageProps {
  mode: 'login' | 'register';
  onSuccess: () => void;
  onSwitchMode: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ mode, onSuccess, onSwitchMode }) => {
  const { login, register } = useAuth();
  const [role, setRole] = useState<Role>('user');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Reset role to 'user' when switching to register mode
  useEffect(() => {
    if (mode === 'register') {
      setRole('user');
    }
  }, [mode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    let success = false;
    
    try {
        if (mode === 'login') {
            success = await login(email, role, password);
        } else {
            success = await register(name, email, role, password);
        }
        if (success) onSuccess();
    } catch (error) {
        console.error(error);
        alert("An error occurred.");
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
        <div className="text-center">
            <div className="mx-auto h-16 w-16 bg-[#e0d4fc]/30 rounded-full flex items-center justify-center border-2 border-[#e0d4fc] mb-4 text-[#b794f4]">
                 <PiggyBank className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                {mode === 'login' ? 'Welcome back' : 'Create account'}
            </h2>
            <p className="mt-2 text-sm text-gray-600">
                {mode === 'login' ? 'Sign in to access your dashboard' : 'Get started with your free template'}
            </p>
        </div>

        {/* Role Switcher - Only visible in Login mode */}
        {mode === 'login' && (
            <div className="flex bg-gray-100 p-1 rounded-lg">
                <button 
                    onClick={() => setRole('user')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-bold rounded-md transition-all ${role === 'user' ? 'bg-[#e0d4fc] text-black shadow-sm ring-1 ring-black/5' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    <UserCircle className="w-4 h-4" /> User
                </button>
                <button 
                    onClick={() => setRole('admin')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-bold rounded-md transition-all ${role === 'admin' ? 'bg-[#e0d4fc] text-black shadow-sm ring-1 ring-black/5' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    <ShieldCheck className="w-4 h-4" /> Admin
                </button>
            </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {mode === 'register' && (
              <div>
                <label htmlFor="name" className="sr-only">Full Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="appearance-none rounded-lg relative block w-full px-3 py-3 border border-gray-300 placeholder-black text-black bg-white focus:outline-none focus:ring-[#b794f4] focus:border-[#b794f4] focus:z-10 sm:text-sm"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}
            <div>
              <label htmlFor="email-address" className="sr-only">Email address</label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none rounded-lg relative block w-full px-3 py-3 border border-gray-300 placeholder-black text-black bg-white focus:outline-none focus:ring-[#b794f4] focus:border-[#b794f4] focus:z-10 sm:text-sm"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="appearance-none rounded-lg relative block w-full px-3 py-3 border border-gray-300 placeholder-black text-black bg-white focus:outline-none focus:ring-[#b794f4] focus:border-[#b794f4] focus:z-10 sm:text-sm"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-[#b794f4] hover:bg-[#9f7aea] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#b794f4] transition-all hover:-translate-y-0.5 shadow-lg shadow-[#b794f4]/30 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                 {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin text-[#e0d4fc]" /> : <ArrowRight className="h-5 w-5 text-[#e0d4fc] group-hover:text-white transition" />}
              </span>
              {mode === 'login' ? 'Sign in' : 'Create Account'}
            </button>
          </div>
        </form>

        <div className="text-center">
            <button onClick={onSwitchMode} className="text-sm font-medium text-[#b794f4] hover:text-[#9f7aea] hover:underline">
                {mode === 'login' ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
            </button>
        </div>
      </div>
    </div>
  );
};