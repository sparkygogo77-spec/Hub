'use client';

import { ArrowDown, Sparkles, Zap, Shield } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        {/* Hero Content */}
        <div className="mb-12">
          <div className="inline-flex items-center space-x-2 bg-gold-100 rounded-full px-6 py-2 mb-8 border-2 border-gold-600">
            <Sparkles size={16} className="text-gold-700" />
            <span className="text-sm text-gold-800 font-semibold">Latest Updates & Announcements</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-gradient">Team Updates</span>
            <br />
            <span className="text-gray-800">What We're Building</span>
          </h1>

          <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-10">
            Follow along with our development journey. Get the latest updates on new features,
            tool releases, and behind-the-scenes insights from our team.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#updates"
              className="bg-gradient-to-r from-gold-600 to-gold-700 px-8 py-4 rounded-md font-bold text-white hover:from-gold-700 hover:to-gold-800 transition-all duration-200 border-2 border-gold-800 shadow-lg"
            >
              View Latest Updates
            </a>
            <a
              href="#tools"
              className="border-2 border-gold-600 px-8 py-4 rounded-md font-semibold text-gold-800 hover:bg-gold-50 transition-all duration-200"
            >
              Explore Tools
            </a>
          </div>
        </div>

        {/* Stats/Quick Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white border-2 border-gold-400 rounded-lg p-6 shadow-md">
            <div className="w-12 h-12 bg-gradient-to-br from-gold-500 to-gold-700 rounded-md flex items-center justify-center mb-3 mx-auto">
              <Zap className="text-white" size={24} />
            </div>
            <h3 className="text-lg font-bold mb-1 text-gray-800">Multiple Chains</h3>
            <p className="text-gray-600 text-sm">Solana, BNB Chain, and more coming soon</p>
          </div>

          <div className="bg-white border-2 border-gold-400 rounded-lg p-6 shadow-md">
            <div className="w-12 h-12 bg-gradient-to-br from-gold-500 to-gold-700 rounded-md flex items-center justify-center mb-3 mx-auto">
              <Shield className="text-white" size={24} />
            </div>
            <h3 className="text-lg font-bold mb-1 text-gray-800">Active Development</h3>
            <p className="text-gray-600 text-sm">Regular updates and new features every week</p>
          </div>

          <div className="bg-white border-2 border-gold-400 rounded-lg p-6 shadow-md">
            <div className="w-12 h-12 bg-gradient-to-br from-gold-500 to-gold-700 rounded-md flex items-center justify-center mb-3 mx-auto">
              <Sparkles className="text-white" size={24} />
            </div>
            <h3 className="text-lg font-bold mb-1 text-gray-800">Community Driven</h3>
            <p className="text-gray-600 text-sm">Built based on feedback from our users</p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="animate-bounce">
          <ArrowDown className="mx-auto text-gold-700" size={24} />
        </div>
      </div>
    </section>
  );
}
