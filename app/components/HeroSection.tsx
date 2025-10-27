'use client';

import { useState, useEffect } from 'react';

export default function HeroSection() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const isDark = theme === 'dark';

  return (
    <section className={`relative h-screen flex items-center justify-center overflow-hidden ${isDark ? 'bg-black' : 'bg-white'} transition-colors duration-500`}>
      {/* Theme Toggle */}
      <button
        onClick={() => setTheme(isDark ? 'light' : 'dark')}
        className="absolute top-6 right-6 z-50 p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:scale-110 transition-transform"
      >
        {isDark ? '☀️' : '🌙'}
      </button>

      {/* Animated blobs */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-0 -right-4 w-96 h-96 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className={`inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full border ${isDark ? 'border-white/10 bg-white/5' : 'border-gray-300 bg-gray-100'}`}>
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
          <span className={`text-xs tracking-wider ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>LIVE CODING</span>
        </div>

        {/* Title */}
        <h1 className="mb-6">
          <span className={`block text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter bg-gradient-to-r ${isDark ? 'from-white via-purple-200 to-pink-200' : 'from-gray-900 via-purple-600 to-pink-600'} bg-clip-text text-transparent`}>
            Code Your Sound
          </span>
        </h1>

        {/* Quote */}
        <p className={`text-lg md:text-xl ${isDark ? 'text-gray-300' : 'text-gray-700'} font-light italic mb-8 max-w-3xl mx-auto`}>
          "Music is counting without being aware"
          <span className={`block text-sm mt-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>— Leibniz</span>
        </p>

        {/* CTAs */}
        <div className="flex gap-4 justify-center">
          <button className={`px-6 py-3 rounded-full font-medium transition-all hover:scale-105 ${isDark ? 'bg-white text-black' : 'bg-black text-white'}`}>
            Start Creating
          </button>
          <button className={`px-6 py-3 rounded-full font-medium border transition-all hover:scale-105 ${isDark ? 'border-white/20 text-white hover:bg-white/10' : 'border-gray-300 text-gray-900 hover:bg-gray-100'}`}>
            Examples
          </button>
        </div>
      </div>

      {/* Code snippet */}
      <div className="absolute bottom-10 right-10 hidden lg:block opacity-50 hover:opacity-100 transition-opacity">
        <code className={`font-mono text-sm ${isDark ? 'text-purple-300' : 'text-purple-600'}`}>
          sound(<span className={isDark ? 'text-yellow-300' : 'text-yellow-600'}>"bd sd hh"</span>)
        </code>
      </div>
    </section>
  );
}
