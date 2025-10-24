'use client';

import { useState } from 'react';
import { ExternalLink, Calendar, Tag, Star, TrendingUp, Flame, Coins } from 'lucide-react';

interface ToolUpdate {
  id: string;
  title: string;
  description: string;
  toolName: string;
  toolLogo: string;
  status: 'new' | 'updated' | 'feature';
  date: string;
  link: string;
  tags: string[];
  metrics?: {
    users?: number;
    volume?: string;
    transactions?: number;
  };
}

const toolUpdates: ToolUpdate[] = [
  {
    id: '1',
    title: 'Solcano v2.0 - Enhanced Token Burning Platform',
    description: 'Major update to our flagship token burning platform featuring improved UI, batch burning capabilities, and advanced analytics dashboard.',
    toolName: 'Solcano',
    toolLogo: '🔥',
    status: 'updated',
    date: '2025-01-15',
    link: 'https://solcano.com',
    tags: ['Token Management', 'DeFi', 'Analytics'],
    metrics: {
      users: 12500,
      volume: '2.3M SOL',
      transactions: 45000
    }
  },
  {
    id: '2',
    title: 'New: Real-time Burn Feed & Community Features',
    description: 'Live feed of token burns across the Solana ecosystem with community voting and engagement features.',
    toolName: 'Solcano',
    toolLogo: '🔥',
    status: 'feature',
    date: '2025-01-10',
    link: 'https://solcano.com/feed',
    tags: ['Community', 'Real-time', 'Social'],
    metrics: {
      transactions: 1200
    }
  },
  {
    id: '3',
    title: 'Partnership with Major Solana Projects',
    description: 'Solcano has partnered with leading Solana DeFi protocols to provide integrated token management solutions.',
    toolName: 'Solcano',
    toolLogo: '🔥',
    status: 'new',
    date: '2025-01-08',
    link: 'https://solcano.com/partnerships',
    tags: ['Partnership', 'Integration', 'DeFi']
  },
  {
    id: '4',
    title: 'Coming Soon: Multi-Chain Support',
    description: 'Expanding beyond Solana to support Ethereum and Polygon networks for cross-chain token management.',
    toolName: 'Solcano',
    toolLogo: '🔥',
    status: 'feature',
    date: '2025-01-05',
    link: 'https://solcano.com/roadmap',
    tags: ['Multi-chain', 'Ethereum', 'Polygon']
  },
  {
    id: '5',
    title: 'New Tool Preview: SolAnalytics',
    description: 'Advanced analytics platform for Solana DeFi providing yield farming insights, liquidity analysis, and portfolio tracking.',
    toolName: 'SolAnalytics',
    toolLogo: '📊',
    status: 'new',
    date: '2025-01-03',
    link: '#',
    tags: ['Analytics', 'DeFi', 'Portfolio'],
    metrics: {
      users: 500
    }
  },
  {
    id: '6',
    title: 'Beta Release: SolSwap DEX Aggregator',
    description: 'Intelligent DEX aggregator that finds the best prices across all Solana AMMs with MEV protection.',
    toolName: 'SolSwap',
    toolLogo: '🔄',
    status: 'new',
    date: '2024-12-28',
    link: '#',
    tags: ['DEX', 'Trading', 'MEV Protection'],
    metrics: {
      volume: '150K SOL'
    }
  }
];

export default function ToolsFeed() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'new' | 'updated' | 'feature'>('all');

  const filteredUpdates = selectedFilter === 'all' 
    ? toolUpdates 
    : toolUpdates.filter(update => update.status === selectedFilter);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      new: { label: 'New', className: 'status-new' },
      updated: { label: 'Updated', className: 'status-updated' },
      feature: { label: 'Feature', className: 'status-feature' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig];
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${config.className}`}>
        {config.label}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <section id="updates" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">Latest Updates</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Stay informed about new features, updates, and announcements from our growing suite of Solana tools.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {[
            { key: 'all', label: 'All Updates' },
            { key: 'new', label: 'New Tools' },
            { key: 'updated', label: 'Updates' },
            { key: 'feature', label: 'Features' }
          ].map((filter) => (
            <button
              key={filter.key}
              onClick={() => setSelectedFilter(filter.key as any)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                selectedFilter === filter.key
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Updates Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredUpdates.map((update) => (
            <div key={update.id} className="feed-card glassmorphism rounded-xl p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{update.toolLogo}</span>
                  <div>
                    <h3 className="font-semibold text-purple-300">{update.toolName}</h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                      <Calendar size={14} />
                      <span>{formatDate(update.date)}</span>
                    </div>
                  </div>
                </div>
                {getStatusBadge(update.status)}
              </div>

              {/* Content */}
              <h4 className="text-xl font-semibold text-white mb-3">{update.title}</h4>
              <p className="text-gray-300 mb-4 leading-relaxed">{update.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {update.tags.map((tag) => (
                  <span
                    key={tag}
                    className="flex items-center space-x-1 bg-gray-800 px-3 py-1 rounded-full text-xs text-gray-300"
                  >
                    <Tag size={12} />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>

              {/* Metrics */}
              {update.metrics && (
                <div className="grid grid-cols-3 gap-4 mb-4 p-3 bg-black/30 rounded-lg">
                  {update.metrics.users && (
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1 text-blue-400 mb-1">
                        <Star size={14} />
                        <span className="text-sm font-semibold">{update.metrics.users.toLocaleString()}</span>
                      </div>
                      <span className="text-xs text-gray-400">Users</span>
                    </div>
                  )}
                  {update.metrics.volume && (
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1 text-green-400 mb-1">
                        <Coins size={14} />
                        <span className="text-sm font-semibold">{update.metrics.volume}</span>
                      </div>
                      <span className="text-xs text-gray-400">Volume</span>
                    </div>
                  )}
                  {update.metrics.transactions && (
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1 text-purple-400 mb-1">
                        <TrendingUp size={14} />
                        <span className="text-sm font-semibold">{update.metrics.transactions.toLocaleString()}</span>
                      </div>
                      <span className="text-xs text-gray-400">Transactions</span>
                    </div>
                  )}
                </div>
              )}

              {/* Action Button */}
              <a
                href={update.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 px-4 py-3 rounded-lg font-medium transition-all duration-200"
              >
                <span>Learn More</span>
                <ExternalLink size={16} />
              </a>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="glassmorphism rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
            <p className="text-gray-300 mb-6">
              Follow our development journey and be the first to know about new tools and features.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-200">
                Subscribe to Updates
              </button>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-gray-600 px-6 py-3 rounded-lg font-medium hover:border-purple-500 transition-all duration-200"
              >
                Follow on Twitter
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
