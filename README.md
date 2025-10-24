# Creator Hub - Main Website

A modern, responsive website showcasing updates and announcements for the Solana tools ecosystem, featuring Solcano and other innovative platforms.

## Features

- 🚀 **Modern Design**: Clean, professional interface with glassmorphism effects
- 📱 **Responsive**: Optimized for all device sizes
- 🔥 **Real-time Updates**: Dynamic feed of tool updates and announcements
- 🎨 **Interactive**: Smooth animations and hover effects
- 🌙 **Dark Theme**: Professional dark mode design
- 📊 **Metrics Dashboard**: Live statistics for tools and platforms

## Project Structure

```
creator-hub-main/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main homepage
│   └── globals.css         # Global styles and animations
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Hero.tsx           # Hero section with features
│   ├── ToolsFeed.tsx      # Main updates feed
│   └── Footer.tsx         # Footer with links and newsletter
├── public/                 # Static assets
└── Configuration files
```

## Tools Featured

### Solcano (Token Burning Platform)
- Advanced token burning capabilities
- Real-time burn feed
- Community features
- Analytics dashboard

### Upcoming Tools
- **SolAnalytics**: DeFi analytics platform
- **SolSwap**: DEX aggregator with MEV protection
- More tools in development...

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS with custom animations
- **TypeScript**: Full type safety
- **Icons**: Lucide React
- **Deployment**: Vercel-ready with static export

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Deploy to Vercel
vercel deploy
```

## Customization

### Adding New Tool Updates

Edit the `toolUpdates` array in `components/ToolsFeed.tsx`:

```typescript
{
  id: 'unique-id',
  title: 'Update Title',
  description: 'Detailed description',
  toolName: 'Tool Name',
  toolLogo: '🔥',
  status: 'new' | 'updated' | 'feature',
  date: '2025-01-01',
  link: 'https://example.com',
  tags: ['Tag1', 'Tag2'],
  metrics: {
    users: 1000,
    volume: '100K SOL',
    transactions: 5000
  }
}
```

### Styling

The project uses Tailwind CSS with custom utility classes defined in `globals.css`:
- `.glassmorphism`: Glass-like transparency effect
- `.text-gradient`: Animated gradient text
- `.feed-card`: Hover effects for update cards
- `.status-*`: Status badge styles

## Deployment

This project is configured for easy deployment to Vercel:

1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

The `next.config.mjs` is configured for static export, making it compatible with various hosting platforms.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details.
