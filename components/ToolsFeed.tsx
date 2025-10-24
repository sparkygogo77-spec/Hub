'use client';

import { useState } from 'react';
import { ExternalLink, Calendar, Tag, Star, TrendingUp, Flame, Coins, User, MessageSquare, ArrowBigUp } from 'lucide-react';

interface ToolUpdate {
  id: string;
  title: string;
  description: string;
  toolName: string;
  toolLogo: string;
  status: 'new' | 'updated' | 'feature' | 'coming-soon';
  date: string;
  link: string;
  tags: string[];
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  upvotes?: number;
  comments?: number;
  metrics?: {
    users?: number;
    volume?: string;
    transactions?: number;
  };
}

const toolUpdates: ToolUpdate[] = [
  {
    id: '1',
    title: 'Sneak Peek: BNBurn - Token Burning Platform for BNB Chain 🔥',
    description: 'We\'re excited to announce our newest project! BNBurn will bring the same powerful token burning features you love from Solcano to the BNB Chain ecosystem. Currently in development with expected beta launch in Q2 2025. Features include: batch burning, analytics dashboard, community features, and cross-chain bridge integration. This will be our first multi-chain expansion!',
    toolName: 'BNBurn',
    toolLogo: '💛',
    status: 'coming-soon',
    date: '2025-01-20',
    link: '#',
    tags: ['BNB Chain', 'Coming Soon', 'Token Burning', 'Multi-chain'],
    author: {
      name: 'Sarah Chen',
      role: 'Lead Developer',
      avatar: '👩‍💻'
    },
    upvotes: 124,
    comments: 18,
    metrics: {
      users: 0
    }
  },
  {
    id: '2',
    title: 'Solcano v2.0 - Enhanced Token Burning Platform Now Live!',
    description: 'Major update is here! We\'ve completely redesigned the UI with a focus on user experience. New features include batch burning (burn up to 100 tokens at once), advanced analytics dashboard with real-time charts, transaction history export, and mobile-responsive design. Special thanks to our beta testers for the valuable feedback!',
    toolName: 'Solcano',
    toolLogo: '🔥',
    status: 'updated',
    date: '2025-01-15',
    link: 'https://solcano.com',
    tags: ['Solana', 'Token Management', 'DeFi', 'Analytics'],
    author: {
      name: 'Mike Johnson',
      role: 'Product Manager',
      avatar: '👨‍💼'
    },
    upvotes: 256,
    comments: 42,
    metrics: {
      users: 12500,
      volume: '2.3M SOL',
      transactions: 45000
    }
  },
  {
    id: '3',
    title: 'BNBurn Development Update - Testing Phase Begins',
    description: 'Quick update on BNBurn development! We\'ve finished the core smart contract and it\'s currently being audited by CertiK. Internal testing has been very promising - the burn mechanism is working flawlessly on testnet. We\'re also implementing some unique features like burn-to-earn rewards and NFT badges for top burners. Stay tuned for more updates!',
    toolName: 'BNBurn',
    toolLogo: '💛',
    status: 'coming-soon',
    date: '2025-01-12',
    link: '#',
    tags: ['BNB Chain', 'Development', 'Smart Contracts', 'Audit'],
    author: {
      name: 'Alex Rodriguez',
      role: 'Blockchain Engineer',
      avatar: '👨‍🔧'
    },
    upvotes: 89,
    comments: 23
  },
  {
    id: '4',
    title: 'New Feature: Real-time Burn Feed & Community Voting',
    description: 'Just shipped a highly requested feature! You can now see a live feed of all token burns happening across the Solana ecosystem in real-time. We\'ve also added community voting where users can upvote burns and the top burns of the week get featured on the homepage. This creates a fun, gamified experience for the community.',
    toolName: 'Solcano',
    toolLogo: '🔥',
    status: 'feature',
    date: '2025-01-10',
    link: 'https://solcano.com/feed',
    tags: ['Solana', 'Community', 'Real-time', 'Social Features'],
    author: {
      name: 'Emily Watson',
      role: 'Frontend Developer',
      avatar: '👩‍🎨'
    },
    upvotes: 178,
    comments: 31,
    metrics: {
      transactions: 1200
    }
  },
  {
    id: '5',
    title: 'Partnership Announcement: Integrating with Major DeFi Protocols',
    description: 'Huge news! Solcano has partnered with several leading Solana DeFi protocols including Jupiter, Raydium, and Orca. This integration will allow users to burn tokens directly from their favorite DeFi platforms. We\'re also working on special burn incentives for these partner protocols. More details coming soon!',
    toolName: 'Solcano',
    toolLogo: '🔥',
    status: 'new',
    date: '2025-01-08',
    link: 'https://solcano.com/partnerships',
    tags: ['Solana', 'Partnership', 'Integration', 'DeFi'],
    author: {
      name: 'David Kim',
      role: 'Business Development',
      avatar: '👨‍💼'
    },
    upvotes: 312,
    comments: 56
  },
  {
    id: '6',
    title: 'Looking Ahead: Our Multi-Chain Vision for 2025',
    description: 'As we continue to grow, we want to share our vision for 2025. Starting with BNBurn on BNB Chain, we plan to expand to Ethereum, Polygon, and Avalanche by end of year. Our goal is to become the leading cross-chain token management platform. We\'re also exploring Layer 2 solutions to reduce gas fees. Your feedback is crucial - let us know which chain you want us to support next!',
    toolName: 'Creator Hub',
    toolLogo: '🌐',
    status: 'feature',
    date: '2025-01-05',
    link: '#roadmap',
    tags: ['Multi-chain', 'Roadmap', 'Vision', 'Community'],
    author: {
      name: 'Sarah Chen',
      role: 'Lead Developer',
      avatar: '👩‍💻'
    },
    upvotes: 445,
    comments: 89
  },
  {
    id: '7',
    title: 'Preview: SolAnalytics - Advanced DeFi Analytics Dashboard',
    description: 'Excited to share a sneak peek of our newest Solana tool! SolAnalytics is an advanced analytics platform providing real-time insights into yield farming opportunities, liquidity pools, and portfolio tracking. Currently in private beta with select users. Features include: customizable dashboards, price alerts, APY calculators, and historical data analysis. Public beta coming in February!',
    toolName: 'SolAnalytics',
    toolLogo: '📊',
    status: 'new',
    date: '2025-01-03',
    link: '#',
    tags: ['Solana', 'Analytics', 'DeFi', 'Portfolio'],
    author: {
      name: 'Jason Lee',
      role: 'Data Engineer',
      avatar: '👨‍💻'
    },
    upvotes: 203,
    comments: 34,
    metrics: {
      users: 500
    }
  },
  {
    id: '8',
    title: 'Beta Release: SolSwap DEX Aggregator with MEV Protection',
    description: 'SolSwap is now in public beta! This intelligent DEX aggregator searches across all major Solana AMMs (Raydium, Orca, Serum) to find you the best swap prices. Built-in MEV protection ensures you get the fairest trades. We\'re seeing average savings of 0.5-2% compared to single DEX swaps. Try it out and let us know your feedback!',
    toolName: 'SolSwap',
    toolLogo: '🔄',
    status: 'new',
    date: '2024-12-28',
    link: '#',
    tags: ['Solana', 'DEX', 'Trading', 'MEV Protection'],
    author: {
      name: 'Marcus Brown',
      role: 'Smart Contract Developer',
      avatar: '👨‍🔬'
    },
    upvotes: 167,
    comments: 28,
    metrics: {
      volume: '150K SOL'
    }
  }
];

export default function ToolsFeed() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'new' | 'updated' | 'feature' | 'coming-soon'>('all');

  const filteredUpdates = selectedFilter === 'all'
    ? toolUpdates
    : toolUpdates.filter(update => update.status === selectedFilter);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      new: { label: 'New', className: 'status-new' },
      updated: { label: 'Updated', className: 'status-updated' },
      feature: { label: 'Feature', className: 'status-feature' },
      'coming-soon': { label: 'Coming Soon', className: 'status-coming-soon' }
    };

    const config = statusConfig[status as keyof typeof statusConfig];
    return (
      <span className={`px-3 py-1 rounded-md text-xs font-bold ${config.className}`}>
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
    <section id="updates" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Update Feed</span>
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Latest announcements, features, and insights from our development team
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {[
            { key: 'all', label: 'All Posts' },
            { key: 'new', label: 'New' },
            { key: 'updated', label: 'Updates' },
            { key: 'feature', label: 'Features' },
            { key: 'coming-soon', label: 'Coming Soon' }
          ].map((filter) => (
            <button
              key={filter.key}
              onClick={() => setSelectedFilter(filter.key as any)}
              className={`px-5 py-2 rounded-md font-semibold transition-all duration-200 border-2 ${
                selectedFilter === filter.key
                  ? 'bg-gradient-to-r from-gold-600 to-gold-700 text-white border-gold-800'
                  : 'bg-white text-gray-700 border-gold-400 hover:border-gold-600'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Reddit-style Updates Feed */}
        <div className="space-y-4">
          {filteredUpdates.map((update) => (
            <div key={update.id} className="feed-card flex gap-3">
              {/* Left side - Upvote section (Reddit-style) */}
              <div className="flex flex-col items-center bg-cream-200 rounded-l-lg p-3 border-r-2 border-gold-400">
                <ArrowBigUp className="text-gold-700 mb-1" size={24} />
                <span className="text-sm font-bold text-gray-800">{update.upvotes || 0}</span>
              </div>

              {/* Main content */}
              <div className="flex-1 p-4">
                {/* Post header - Author info */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">{update.toolLogo}</span>
                  <div className="flex items-center gap-2 flex-wrap text-sm text-gray-600">
                    <span className="font-semibold text-gold-800">{update.toolName}</span>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <span className="text-lg">{update.author.avatar}</span>
                      <span className="font-medium text-gray-700">{update.author.name}</span>
                      <span className="text-gray-500">({update.author.role})</span>
                    </div>
                    <span>•</span>
                    <span className="text-gray-500">{formatDate(update.date)}</span>
                    <span>•</span>
                    {getStatusBadge(update.status)}
                  </div>
                </div>

                {/* Post title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-gold-800 cursor-pointer">
                  {update.title}
                </h3>

                {/* Post description */}
                <p className="text-gray-700 mb-4 leading-relaxed">
                  {update.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {update.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-gold-100 border border-gold-400 px-3 py-1 rounded-md text-xs font-medium text-gold-900"
                    >
                      #{tag.replace(/\s+/g, '')}
                    </span>
                  ))}
                </div>

                {/* Metrics */}
                {update.metrics && (update.metrics.users || update.metrics.volume || update.metrics.transactions) && (
                  <div className="flex flex-wrap gap-4 mb-4 p-3 bg-cream-100 rounded-md border border-gold-300">
                    {update.metrics.users !== undefined && update.metrics.users > 0 && (
                      <div className="flex items-center gap-2">
                        <Star size={16} className="text-gold-700" />
                        <span className="text-sm font-semibold text-gray-800">{update.metrics.users.toLocaleString()} Users</span>
                      </div>
                    )}
                    {update.metrics.volume && (
                      <div className="flex items-center gap-2">
                        <Coins size={16} className="text-gold-700" />
                        <span className="text-sm font-semibold text-gray-800">{update.metrics.volume} Volume</span>
                      </div>
                    )}
                    {update.metrics.transactions && (
                      <div className="flex items-center gap-2">
                        <TrendingUp size={16} className="text-gold-700" />
                        <span className="text-sm font-semibold text-gray-800">{update.metrics.transactions.toLocaleString()} Transactions</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Action footer - Reddit style */}
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <button className="flex items-center gap-1 hover:bg-gold-100 px-3 py-1 rounded-md transition-colors">
                    <MessageSquare size={16} />
                    <span className="font-medium">{update.comments || 0} Comments</span>
                  </button>
                  {update.link !== '#' && update.link !== '#roadmap' && (
                    <a
                      href={update.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 hover:bg-gold-100 px-3 py-1 rounded-md transition-colors font-medium text-gold-800"
                    >
                      <ExternalLink size={16} />
                      <span>Visit Tool</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="bg-white border-2 border-gold-500 rounded-lg p-8 shadow-lg">
            <h3 className="text-2xl font-bold mb-3 text-gray-900">Never Miss an Update</h3>
            <p className="text-gray-700 mb-6">
              Subscribe to get notified about new features, tool releases, and team announcements
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-gold-600 to-gold-700 px-6 py-3 rounded-md font-bold text-white hover:from-gold-700 hover:to-gold-800 transition-all duration-200 border-2 border-gold-800 shadow-md">
                Subscribe to Updates
              </button>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-gold-600 px-6 py-3 rounded-md font-semibold text-gold-800 hover:bg-gold-50 transition-all duration-200"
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
