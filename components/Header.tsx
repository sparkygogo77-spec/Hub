'use client';

import { useState } from 'react';
import { Menu, X, ExternalLink } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: 'Tools', href: '#tools' },
    { name: 'Updates', href: '#updates' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-white border-b-4 border-gold-600 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gradient-to-br from-gold-500 to-gold-700 rounded-md mr-3"></div>
            <span className="text-xl font-bold text-gradient">Creator Hub Updates</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-gold-700 font-medium transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
            <a
              href="https://solcano.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 bg-gradient-to-r from-gold-600 to-gold-700 px-4 py-2 rounded-md hover:from-gold-700 hover:to-gold-800 text-white font-semibold transition-all duration-200 border-2 border-gold-800"
            >
              <span>Visit Solcano</span>
              <ExternalLink size={16} />
            </a>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-gold-700"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t-2 border-gold-400">
            <div className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-gold-700 font-medium transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <a
                href="https://solcano.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1 bg-gradient-to-r from-gold-600 to-gold-700 px-4 py-2 rounded-md hover:from-gold-700 hover:to-gold-800 text-white font-semibold transition-all duration-200 border-2 border-gold-800 w-fit"
              >
                <span>Visit Solcano</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
