import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ToolCategory } from '@/types/tool';
import { getToolsByCategory } from '@/tools/registry';
import { SEOHead } from '@/components/seo/SEOHead';
import { DynamicIcon } from '@/utils/iconHelper';
import { Code, DollarSign, Bot } from 'lucide-react';

export const CategoryPage: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const catKey = (category || 'developer').toLowerCase() as ToolCategory;

  const tools = getToolsByCategory(catKey);

  const getCategoryDetails = () => {
    switch (catKey) {
      case 'developer':
        return {
          title: 'Developer Tools',
          description: 'Formatters, Encoders, Decoders, Code Validators, Hash Generators, and SQL/YAML Converters for software engineers.',
          icon: <Code className="w-8 h-8 text-indigo-500" />
        };
      case 'finance':
        return {
          title: 'Finance Calculators',
          description: 'Calculate GST, EMI, Compound Interest, Loan schedules, and convert real-time global currency exchange rates.',
          icon: <DollarSign className="w-8 h-8 text-emerald-500" />
        };
      case 'ai':
        return {
          title: 'AI Utilities',
          description: 'Token Estimators, Master Prompt Generators, and Markdown conversion tools for LLM practitioners.',
          icon: <Bot className="w-8 h-8 text-purple-500" />
        };
      default:
        return {
          title: 'Utility Tools',
          description: 'Browse our collection of fast, privacy-friendly online utilities.',
          icon: <Code className="w-8 h-8 text-primary" />
        };
    }
  };

  const details = getCategoryDetails();

  return (
    <>
      <SEOHead
        title={`${details.title} | Free Online Utilities`}
        description={details.description}
        canonicalUrl={`https://albasti.qzz.io/category/${catKey}`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in">
        {/* Category Header */}
        <div className="flex items-center space-x-4 pb-6 border-b border-border/80">
          <div className="p-4 rounded-2xl bg-muted/40 border border-border/80">
            {details.icon}
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-foreground">{details.title}</h1>
            <p className="text-sm text-muted-foreground mt-1 max-w-2xl">{details.description}</p>
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <Link
              key={tool.id}
              to={`/tools/${tool.slug}`}
              className="glass-panel p-6 rounded-2xl card-hover flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-primary/10 text-primary w-fit group-hover:scale-105 transition-transform">
                  <DynamicIcon name={tool.icon} className="w-5 h-5" />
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
