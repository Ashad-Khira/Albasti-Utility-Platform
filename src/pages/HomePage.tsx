import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Sparkles, ArrowRight, Code, DollarSign, Bot, ShieldCheck, Zap, Lock, ChevronRight, Layers } from 'lucide-react';
import { SEOHead } from '@/components/seo/SEOHead';
import { getAllTools, getTrendingTools, getToolsByCategory } from '@/tools/registry';
import { DynamicIcon } from '@/utils/iconHelper';
import { AdPlaceholder } from '@/components/common/AdPlaceholder';

export const HomePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const trendingTools = getTrendingTools();
  const devToolsCount = getToolsByCategory('developer').length;
  const financeToolsCount = getToolsByCategory('finance').length;
  const aiToolsCount = getToolsByCategory('ai').length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/tools?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <>
      <SEOHead
        title="Free Online Developer & Utility Tools | Albasti"
        description="Fast, secure, privacy-friendly free online tools for developers, creators, students, and professionals. 100% Client-Side JSON, JWT, GST, EMI, & AI tools."
        keywords={['free online tools', 'developer tools', 'utility platform', 'json formatter', 'gst calculator', 'jwt decoder']}
      />

      <div className="space-y-16 py-8 sm:py-16 animate-fade-in">
        {/* HERO SECTION */}
        <section className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary">
            <Sparkles className="w-3.5 h-3.5" />
            <span>100% Free & Privacy First • Client-Side Processing</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
            Free Online <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Utility Tools</span>
          </h1>

          <p className="text-base sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Fast, secure, privacy-friendly tools for developers, creators, students, and professionals worldwide. No registration required.
          </p>

          {/* Hero Search Bar */}
          <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto pt-4">
            <div className="relative flex items-center">
              <Search className="absolute left-4 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tools (e.g. JSON Formatter, JWT, GST, Password Generator)..."
                className="w-full h-14 pl-12 pr-32 bg-card border border-border/80 rounded-2xl shadow-lg text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="absolute right-2 px-4 py-2.5 bg-primary text-primary-foreground text-xs font-semibold rounded-xl hover:bg-primary/90 transition-colors"
              >
                Browse Tools
              </button>
            </div>
          </form>

          {/* Feature Badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs text-muted-foreground font-medium">
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>Sub-millisecond Speed</span>
            </div>
            <div className="flex items-center space-x-2">
              <Lock className="w-4 h-4 text-emerald-500" />
              <span>Zero Server Logs</span>
            </div>
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-indigo-500" />
              <span>Offline Ready</span>
            </div>
          </div>
        </section>

        {/* Ad Placeholder below hero */}
        <div className="max-w-7xl mx-auto px-4">
          <AdPlaceholder slot="below-hero" />
        </div>

        {/* CATEGORIES SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">Explore Categories</h2>
              <p className="text-xs text-muted-foreground">Pick a domain category to browse curated utilities</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Developer Tools Card */}
            <Link
              to="/category/developer"
              className="glass-panel p-6 rounded-2xl card-hover flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-500 w-fit group-hover:scale-110 transition-transform">
                  <Code className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">Developer Tools</h3>
                  <p className="text-xs text-muted-foreground mt-1">JSON, Base64, JWT, Hash, SQL, Formatters, & Encoders</p>
                </div>
              </div>
              <div className="pt-6 flex items-center justify-between text-xs font-semibold text-indigo-500">
                <span>{devToolsCount} Utilities</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Finance Calculators Card */}
            <Link
              to="/category/finance"
              className="glass-panel p-6 rounded-2xl card-hover flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-500 w-fit group-hover:scale-110 transition-transform">
                  <DollarSign className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">Finance Calculators</h3>
                  <p className="text-xs text-muted-foreground mt-1">GST, Loan EMI, Compound Interest, Currency Rates</p>
                </div>
              </div>
              <div className="pt-6 flex items-center justify-between text-xs font-semibold text-emerald-500">
                <span>{financeToolsCount} Calculators</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* AI Utilities Card */}
            <Link
              to="/category/ai"
              className="glass-panel p-6 rounded-2xl card-hover flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-500 w-fit group-hover:scale-110 transition-transform">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">AI Utilities</h3>
                  <p className="text-xs text-muted-foreground mt-1">Token Estimators, Master Prompt Generators, Markdown</p>
                </div>
              </div>
              <div className="pt-6 flex items-center justify-between text-xs font-semibold text-purple-500">
                <span>{aiToolsCount} AI Tools</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* More Coming Soon Card */}
            <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between border-dashed border-border/80 opacity-80">
              <div className="space-y-4">
                <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-500 w-fit">
                  <Layers className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">More Coming Soon</h3>
                  <p className="text-xs text-muted-foreground mt-1">PDF Tools, Image Compressors, QR Generators in active development</p>
                </div>
              </div>
              <div className="pt-6 text-xs font-semibold text-muted-foreground font-mono">
                Phase 2 Pipeline
              </div>
            </div>
          </div>
        </section>

        {/* TRENDING TOOLS SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">Trending Utilities</h2>
              <p className="text-xs text-muted-foreground">Most popular free online tools accessed today</p>
            </div>
            <Link to="/tools" className="text-xs font-semibold text-primary hover:underline flex items-center space-x-1">
              <span>View All 60+ Tools</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trendingTools.map((tool) => (
              <Link
                key={tool.id}
                to={`/tools/${tool.slug}`}
                className="glass-panel p-5 rounded-2xl card-hover flex items-start space-x-4 group"
              >
                <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20 shrink-0 group-hover:scale-105 transition-transform">
                  <DynamicIcon name={tool.icon} className="w-5 h-5" />
                </div>
                <div className="space-y-1 truncate">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-bold text-sm text-foreground truncate group-hover:text-primary transition-colors">
                      {tool.title}
                    </h3>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{tool.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};
