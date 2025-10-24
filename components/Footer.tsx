'use client';

import { ExternalLink, Github, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  const tools = [
    { name: 'Solcano', description: 'Token Burning Platform (Solana)', link: 'https://solcano.com' },
    { name: 'BNBurn', description: 'Token Burning (BNB Chain) - Coming Soon', link: '#' },
    { name: 'SolAnalytics', description: 'DeFi Analytics Dashboard', link: '#' },
    { name: 'SolSwap', description: 'DEX Aggregator', link: '#' },
  ];

  const resources = [
    { name: 'Documentation', link: '#' },
    { name: 'API Reference', link: '#' },
    { name: 'Roadmap', link: '#' },
    { name: 'Blog', link: '#' },
  ];

  const social = [
    { name: 'Twitter', icon: Twitter, link: 'https://twitter.com' },
    { name: 'GitHub', icon: Github, link: 'https://github.com' },
    { name: 'Email', icon: Mail, link: 'mailto:contact@creator-hub.com' },
  ];

  return (
    <footer className="bg-cream-300 border-t-4 border-gold-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-gold-500 to-gold-700 rounded-md mr-3"></div>
              <span className="text-xl font-bold text-gradient">Creator Hub</span>
            </div>
            <p className="text-gray-700 mb-6 max-w-md">
              Building innovative tools and platforms for blockchain ecosystems.
              Empowering users with cutting-edge DeFi solutions across multiple chains.
            </p>
            <div className="flex space-x-4">
              {social.map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-700 hover:text-gold-700 transition-colors duration-200"
                >
                  <item.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Tools Section */}
          <div>
            <h3 className="text-gray-900 font-bold mb-4">Our Tools</h3>
            <ul className="space-y-3">
              {tools.map((tool) => (
                <li key={tool.name}>
                  <a
                    href={tool.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center space-x-2 text-gray-700 hover:text-gold-700 transition-colors duration-200"
                  >
                    <span className="font-medium">{tool.name}</span>
                    <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </a>
                  <p className="text-sm text-gray-600 mt-1">{tool.description}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Section */}
          <div>
            <h3 className="text-gray-900 font-bold mb-4">Resources</h3>
            <ul className="space-y-3">
              {resources.map((resource) => (
                <li key={resource.name}>
                  <a
                    href={resource.link}
                    className="text-gray-700 hover:text-gold-700 font-medium transition-colors duration-200"
                  >
                    {resource.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-white border-2 border-gold-500 rounded-lg p-6 mb-8 shadow-md">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Stay in the Loop</h3>
              <p className="text-gray-700">Get updates about new tools and features delivered to your inbox.</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-64 px-4 py-3 bg-cream-100 border-2 border-gold-400 rounded-l-md focus:outline-none focus:border-gold-600 text-gray-900"
              />
              <button className="bg-gradient-to-r from-gold-600 to-gold-700 px-6 py-3 rounded-r-md font-bold text-white hover:from-gold-700 hover:to-gold-800 transition-all duration-200 border-2 border-gold-800">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t-2 border-gold-500">
          <p className="text-gray-700 text-sm mb-4 md:mb-0 font-medium">
            © 2025 Creator Hub. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-700 hover:text-gold-700 font-medium transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-700 hover:text-gold-700 font-medium transition-colors duration-200">
              Terms of Service
            </a>
            <a href="#" className="text-gray-700 hover:text-gold-700 font-medium transition-colors duration-200">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
