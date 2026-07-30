import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import { getAllTools, searchTools } from '@/tools/registry';
import { ToolCategory } from '@/types/tool';
import { SEOHead } from '@/components/seo/SEOHead';
import { DynamicIcon } from '@/utils/iconHelper';

export const AllToolsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const tools = searchTools(query).filter((t) => categoryFilter === 'all' || t.category === categoryFilter);

  return (
    <>
      <SEOHead
        title="All Free Online Utility Tools | Albasti"
        description="Browse all free online tools: JSON Formatter, Base64, GST Calculator, EMI Calculator, Token Estimator, and 60+ utilities."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground">All Online Tools & Utilities</h1>
          <p className="text-sm text-muted-foreground mt-1">Explore our complete index of client-side developer, finance, and AI tools.</p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 glass-panel rounded-2xl">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search all tools..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-card border border-border rounded-xl focus:outline-none"
            />
          </div>

          <div className="flex items-center space-x-2 text-xs w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            <span className="text-muted-foreground font-semibold flex items-center space-x-1 shrink-0">
              <Filter className="w-3.5 h-3.5" />
              <span>Category:</span>
            </span>
            {['all', 'developer', 'finance', 'ai'].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider capitalize transition-colors ${
                  categoryFilter === cat ? 'bg-primary text-primary-foreground' : 'bg-muted/60 text-muted-foreground hover:bg-muted'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Tools Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <Link
              key={tool.id}
              to={`/tools/${tool.slug}`}
              className="glass-panel p-6 rounded-2xl card-hover flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary w-fit group-hover:scale-105 transition-transform">
                    <DynamicIcon name={tool.icon} className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border/50">
                    {tool.category}
                  </span>
                </div>
                <h2 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {tool.title}
                </h2>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {tool.description}
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-primary">
                <span>Use Tool</span>
                <span>→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};
