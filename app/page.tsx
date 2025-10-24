'use client';

import Header from '@/components/Header';
import ToolsFeed from '@/components/ToolsFeed';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900/10 via-black to-blue-900/10">
      <Header />
      <Hero />
      <ToolsFeed />
      <Footer />
    </div>
  );
}
