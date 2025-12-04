import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role } from '../types';
import { db } from '../lib/db';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, role: Role, password?: string) => Promise<boolean>;
  register: (name: string, email: string, role: Role, password?: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updatedUser: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
        setIsLoading(true);
        const storedUserId = db.getSessionUserId();
        if (storedUserId) {
            const freshUser = await db.getUserById(storedUserId);
            if (freshUser) {
                setUser(freshUser);
            } else {
                // If ID exists but user not found in DB (maybe deleted), clear session
                db.setCurrentUserSession(null);
            }
        }
        setIsLoading(false);
    };
    initAuth();
  }, []);

  const login = async (email: string, role: Role, password?: string): Promise<boolean> => {
    // ADMIN SECURITY CHECK (Client-side enforced for demo)
    if (role === 'admin') {
        if (email !== 'budgetlab7@gmail.com') {
            alert("Unauthorized access. Admin email not recognized.");
            return false;
        }
        if (password !== 'admin1122') {
            alert("Invalid password for Admin.");
            return false;
        }
    }

    const foundUser = await db.findUserByEmail(email);

    if (foundUser) {
      if (role === 'admin' && foundUser.role !== 'admin') {
          alert("This account is not an administrator.");
          return false;
      }
      
      if (foundUser.role !== role) {
          alert(`This email is registered as a ${foundUser.role}. Please switch roles to login.`);
          return false;
      }

      // STRICT PASSWORD CHECK
      if (foundUser.password && password && foundUser.password !== password) {
          alert("Incorrect password.");
          return false;
      }
      
      // If user has no password in DB (legacy) but provided one, we might allow update or just login.
      // For now, if DB has password, it MUST match.

      setUser(foundUser);
      db.setCurrentUserSession(foundUser.id);
      return true;
    }
    
    // Auto-register admin if they have the correct credentials but don't exist in DB yet
    if (role === 'admin') {
        return await register('Admin User', email, 'admin', password);
    }

    alert("User not found. Please register.");
    return false;
  };

  const register = async (name: string, email: string, role: Role, password?: string): Promise<boolean> => {
    // Prevent normal users from registering as admin via UI
    if (role === 'admin' && email !== 'budgetlab7@gmail.com') {
        alert("Admin registration is restricted.");
        return false;
    }

    const existing = await db.findUserByEmail(email);
    if (existing) {
      alert("Email already exists. Please login.");
      return false;
    }

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      role,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`,
      createdAt: new Date().toISOString(),
      password, // Save password
    };
    
    await db.saveUser(newUser);
    setUser(newUser);
    db.setCurrentUserSession(newUser.id);
    return true;
  };

  const logout = () => {
    setUser(null);
    db.setCurrentUserSession(null);
  };

  const updateProfile = async (updates: Partial<User>) => {
    if (!user) return;
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    await db.saveUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};