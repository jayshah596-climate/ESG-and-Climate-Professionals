'use client';

import Link from 'next/link';
import { Moon, Sun, Leaf, Menu, X } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { useState } from 'react';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-gray-950/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-green-500 to-brand-blue-500 flex items-center justify-center">
            <Leaf className="text-white" size={16} />
          </div>
          <span className="gradient-text hidden sm:block">ESG &amp; Climate Hub</span>
          <span className="gradient-text sm:hidden">ESG Hub</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden sm:flex items-center gap-6 text-sm font-medium">
          <Link
            href="/"
            className="text-gray-600 dark:text-gray-400 hover:text-brand-green-600 dark:hover:text-brand-green-400 transition-colors"
          >
            Browse Profiles
          </Link>
          <Link
            href="/submit/"
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-green-600 hover:bg-brand-green-700 text-white text-sm font-semibold transition-colors"
          >
            + Add Profile
          </Link>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400"
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        {/* Mobile */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400"
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="sm:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 px-4 py-4 space-y-3">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-brand-green-600 dark:hover:text-brand-green-400 py-2"
          >
            Browse Profiles
          </Link>
          <Link
            href="/submit/"
            onClick={() => setMobileOpen(false)}
            className="block text-center px-4 py-2 rounded-lg bg-brand-green-600 text-white text-sm font-semibold"
          >
            + Add Your Profile
          </Link>
        </div>
      )}
    </nav>
  );
}
