import React, { useState } from 'react';
import { GraduationCap, BookOpen, User, Mail, Lock, AlertCircle } from 'lucide-react';
import InputField from './InputField';

interface LoginFormProps {
  onLoginSuccess: (username: string) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    // Simulate API call with validation
    setTimeout(() => {
      setIsLoading(false);
      // Added Aditya/Aditya to valid credentials
      if ((username === 'lokesh' && password === 'lokesh') || (username === 'Aditya' && password === 'Aditya')) {
        // Capitalize first letter for display consistency if needed, or pass as is
        const displayUser = username.charAt(0).toUpperCase() + username.slice(1);
        onLoginSuccess(displayUser);
      } else {
        setError('Invalid credentials. Please try again.');
      }
    }, 1000);
  };

  return (
    <div className="bg-slate-50/95 backdrop-blur-sm rounded-[2.5rem] shadow-2xl px-8 py-10 md:px-10 md:py-12 w-full mx-auto transition-transform hover:scale-[1.01] duration-300 border border-white/50">
      
      {/* Header Section */}
      <div className="text-center mb-8">
        <h1 className="text-[#0072BC] text-3xl md:text-4xl font-extrabold tracking-wide mb-6">
          SMART LEARNERS.AI
        </h1>
        
        {/* Icons Group */}
        <div className="flex justify-center gap-4 mb-4 text-[#00A0E3]">
          <GraduationCap size={32} strokeWidth={2.5} />
          <BookOpen size={32} strokeWidth={2.5} />
          <User size={32} strokeWidth={2.5} />
        </div>

        <h2 className="text-[#0e3b68] text-2xl font-bold mb-2">
          Student Portal
        </h2>
        <p className="text-slate-500 text-sm font-medium tracking-wide">
          Unlock your potential. Shape the future.
        </p>
      </div>

      {/* Form Section */}
      <form onSubmit={handleSubmit} className="space-y-5">
        
        <InputField 
          id="username"
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          icon={<Mail size={20} className="text-[#00A0E3]" />}
        />

        <InputField 
          id="password"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          icon={<Lock size={20} className="text-[#00A0E3]" />}
          isPassword={true}
        />

        {error && (
          <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg border border-red-100 animate-pulse">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-[#00b4db] to-[#004e92] hover:from-[#00c6ea] hover:to-[#005cb2] text-white font-bold py-3.5 px-4 rounded-full shadow-lg transform transition-all duration-200 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
        >
          {isLoading ? 'Verifying...' : 'Access Dashboard'}
        </button>

      </form>

      {/* Footer Links */}
      <div className="mt-8 flex justify-between items-center text-sm font-semibold">
        <a href="#" className="text-[#00A0E3] hover:text-[#0072BC] transition-colors">
          Forgot Password?
        </a>
        <a href="#" className="text-[#00A0E3] hover:text-[#0072BC] transition-colors">
          Help Center
        </a>
      </div>

      {/* Copyright */}
      <div className="mt-8 text-center">
        <p className="text-gray-400 text-xs">
          © 2025 SMARTLEARNERS AI. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default LoginForm;