import { Sparkles, Sun, Moon } from 'lucide-react';
import { FloatingClouds, FloatingStars, FloatingFlowers, Bows, HelloKittyIcon } from './Decorations';
import { useEffect, useState } from 'react';

export default function Header() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);
  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-pink-200 via-pink-100 to-white dark:from-gray-800 dark:via-gray-900 dark:to-black pt-20 pb-16">
      <div className="absolute inset-0">
        <FloatingClouds />
        <FloatingStars />
        <FloatingFlowers />
        <Bows />
      </div>
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 text-pink-300">
          <HelloKittyIcon className="w-12 h-12 animate-pulse" />
        </div>
        <div className="absolute top-20 right-20 text-pink-300">
          <Sparkles className="w-6 h-6 fill-current animate-pulse" />
        </div>
        <div className="absolute bottom-20 left-1/4 text-pink-200">
          <HelloKittyIcon className="w-10 h-10 animate-pulse" />
        </div>
        <div className="absolute top-40 right-1/3 text-pink-200">
          <Sparkles className="w-8 h-8 fill-current animate-pulse" />
        </div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <button type="button" onClick={toggleTheme} aria-label="Toggle theme" className="absolute top-4 right-4 bg-white/70 dark:bg-gray-800/70 backdrop-blur rounded-full p-2 border-2 border-pink-200 dark:border-gray-700 shadow transition-transform hover:scale-105">
          {isDark ? <Sun className="w-5 h-5 text-yellow-300" /> : <Moon className="w-5 h-5 text-pink-500" />}
        </button>
        <div className="inline-block mb-6 relative">
          <div className="absolute -top-3 -right-3 w-16 h-16 bg-pink-300 rounded-full opacity-40 blur-xl"></div>
          <img
            src="/imaneeeeee.jpg"
            alt="Imane Laksiri"
            className="w-40 h-40 rounded-full border-8 border-white shadow-2xl object-cover mx-auto relative z-10"
          />
          
        </div>

        <h1 className="text-5xl md:text-6xl font-bold mb-4 text-pink-600" style={{ fontFamily: 'Quicksand, system-ui, sans-serif' }}>
          Imane Laksiri
        </h1>

      
      </div>
    </header>
  );
}
