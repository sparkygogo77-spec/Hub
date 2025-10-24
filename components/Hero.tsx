'use client';

import { ArrowDown, Sparkles, Zap, Shield } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        {/* Hero Content */}
        <div className="mb-16">
          <div className="inline-flex items-center space-x-2 bg-purple-900/30 rounded-full px-6 py-2 mb-8 border border-purple-500/30">
            <Sparkles size={16} className="text-purple-400" />
            <span className="text-sm text-purple-300">Building the Future of Solana</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-gradient">Innovative Tools</span>
            <br />
            <span className="text-white">for Solana Ecosystem</span>
          </h1>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12">
            We create cutting-edge tools and platforms that empower the Solana community. 
            From token management to DeFi solutions, stay updated on our latest innovations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#updates"
              className="bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-4 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-200"
            >
              View Latest Updates
            </a>
            <a
              href="#tools"
              className="border border-gray-600 px-8 py-4 rounded-lg font-semibold hover:border-purple-500 transition-all duration-200"
            >
              Explore Tools
            </a>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="glassmorphism rounded-xl p-6 hover:scale-105 transition-transform duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Zap className="text-white" size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
            <p className="text-gray-400">Built on Solana's high-performance blockchain for instant transactions</p>
          </div>

          <div className="glassmorphism rounded-xl p-6 hover:scale-105 transition-transform duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Shield className="text-white" size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Secure & Reliable</h3>
            <p className="text-gray-400">Enterprise-grade security with transparent, audited smart contracts</p>
          </div>

          <div className="glassmorphism rounded-xl p-6 hover:scale-105 transition-transform duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Sparkles className="text-white" size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-2">User-Friendly</h3>
            <p className="text-gray-400">Intuitive interfaces designed for both beginners and power users</p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="animate-bounce">
          <ArrowDown className="mx-auto text-gray-400" size={24} />
        </div>
      </div>
    </section>
  );
}
