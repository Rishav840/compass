import React, { useState, useEffect } from 'react';
import { Compass,Sun, Moon, Clock as ClockIcon } from 'lucide-react';

const Header: React.FC = () => {
  const [isLight, setIsLight] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    // Check localStorage for theme preference
    const savedTheme = localStorage.getItem('theme');
    const isLightMode = savedTheme === 'light';
    
    setIsLight(isLightMode);
    if (isLightMode) {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }

    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleTheme = () => {
    const newMode = !isLight;
    setIsLight(newMode);
    if (newMode) {
      document.documentElement.classList.add('light');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    }
  };

  return (
    <header className="w-full flex items-center justify-between px-6 py-4 border-b border-hairline bg-canvas-soft/50 backdrop-blur-md sticky top-0 z-50">
      <a href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center">
          <svg className='w-6 h-6' width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"> <circle cx="12" cy="12" r="10" stroke="#6e6e6e" stroke-width="1.5"></circle> <polygon points="12,5 14.5,12 12,12" fill="#ff0055"></polygon> <polygon points="12,19 9.5,12 12,12" fill="#6e6e6e"></polygon> </svg>
        </div>
        <span className="font-geist font-bold text-lg tracking-tight hidden sm:inline-block">Online Compass Live</span>
      </a>

      <div className="flex items-center gap-4">
        {/* Local Time Display */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-hairline">
          <ClockIcon size={14} className="text-body" />
          <span className="text-caption-mono text-ink font-medium tabular-nums">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>
        </div>

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full border border-hairline bg-canvas hover:bg-canvas-soft transition-colors shadow-sm"
          aria-label="Toggle theme"
        >
          {isLight ? <Moon size={18} className="text-ink" /> : <Sun size={18} className="text-ink" />}
        </button>
      </div>
    </header>
  );
};

export default Header;
