import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Copy, Download, RotateCcw, Trash2, Share2, Check, Sparkles, 
  HelpCircle, ChevronDown, ChevronRight, Keyboard, Info, ArrowRight 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ToolMetadata } from '@/types/tool';
import { SEOHead } from '@/components/seo/SEOHead';
import { DynamicIcon } from '@/utils/iconHelper';
import { getRelatedTools } from '@/tools/registry';
import { AdPlaceholder } from '@/components/common/AdPlaceholder';

interface ToolShellProps {
  metadata: ToolMetadata;
  children: React.ReactNode;
  onCopy?: () => void;
  onDownload?: () => void;
  onClear?: () => void;
  onReset?: () => void;
  onLoadExample?: (input: string) => void;
  outputValue?: string;
  hasOutput?: boolean;
}

export const ToolShell: React.FC<ToolShellProps> = ({
  metadata,
  children,
  onCopy,
  onDownload,
  onClear,
  onReset,
  onLoadExample,
  outputValue,
  hasOutput = false,
}) => {
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const relatedTools = getRelatedTools(metadata.category, metadata.id, 4);

  const handleCopy = () => {
    if (onCopy) {
      onCopy();
    } else if (outputValue) {
      navigator.clipboard.writeText(outputValue);
    }
    setCopied(true);
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    const url = window.location.href;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    }
  };

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Tools', url: '/tools' },
    { name: metadata.category.toUpperCase(), url: `/category/${metadata.category}` },
    { name: metadata.title, url: `/tools/${metadata.slug}` },
  ];

  return (
    <>
      <SEOHead
        title={metadata.title}
        description={metadata.description}
        keywords={metadata.keywords}
        canonicalUrl={`https://albasti.qzz.io/tools/${metadata.slug}`}
        faqs={metadata.faqs}
        breadcrumbs={breadcrumbs}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        {/* Breadcrumb Header */}
        <nav className="flex items-center space-x-2 text-xs text-muted-foreground mb-6 font-mono overflow-x-auto pb-2">
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={crumb.url}>
              {idx > 0 && <ChevronRight className="w-3 h-3 text-muted-foreground/60 shrink-0" />}
              <Link
                to={crumb.url}
                className={`hover:text-primary transition-colors whitespace-nowrap ${
                  idx === breadcrumbs.length - 1 ? 'text-foreground font-semibold' : ''
                }`}
              >
                {crumb.name}
              </Link>
            </React.Fragment>
          ))}
        </nav>

        {/* Tool Title Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-border/80">
          <div className="flex items-start space-x-4">
            <div className="p-3 rounded-2xl bg-primary/10 text-primary border border-primary/20 shrink-0">
              <DynamicIcon name={metadata.icon} className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center space-x-3 mb-1">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                  {metadata.title}
                </h1>
                <span className="text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-semibold border border-primary/20">
                  {metadata.category}
                </span>
              </div>
              <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
                {metadata.description}
              </p>
            </div>
          </div>

          {/* Utility Quick Action Bar */}
          <div className="flex items-center space-x-2 shrink-0 self-start md:self-center">
            {onReset && (
              <button
                onClick={onReset}
                title="Reset Inputs"
                className="flex items-center space-x-1 px-3 py-2 text-xs font-medium text-muted-foreground bg-muted/60 hover:bg-muted rounded-xl border border-border transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}

            {onClear && (
              <button
                onClick={onClear}
                title="Clear Text"
                className="flex items-center space-x-1 px-3 py-2 text-xs font-medium text-muted-foreground bg-muted/60 hover:bg-muted rounded-xl border border-border transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Clear</span>
              </button>
            )}

            <button
              onClick={handleShare}
              title="Share Tool"
              className="flex items-center space-x-1 px-3 py-2 text-xs font-medium text-muted-foreground bg-muted/60 hover:bg-muted rounded-xl border border-border transition-colors"
            >
              {shared ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{shared ? 'Copied Link' : 'Share'}</span>
            </button>

            {onDownload && (
              <button
                onClick={onDownload}
                title="Download Output"
                className="flex items-center space-x-1 px-3.5 py-2 text-xs font-medium text-foreground bg-secondary hover:bg-secondary/80 rounded-xl border border-border transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>
            )}

            <button
              onClick={handleCopy}
              disabled={!hasOutput && !outputValue}
              className={`flex items-center space-x-1.5 px-4 py-2 text-xs font-semibold rounded-xl transition-all shadow-sm ${
                copied
                  ? 'bg-emerald-600 text-white'
                  : 'bg-primary text-primary-foreground hover:bg-primary/90'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Result'}</span>
            </button>
          </div>
        </div>

        {/* Main Content Layout (Tool UI + Ad Slot) */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3 space-y-8">
            {/* Interactive Tool Area */}
            <div className="glass-panel p-4 sm:p-6 rounded-2xl shadow-sm">
              {children}
            </div>

            {/* Example Presets Section */}
            {metadata.examples && metadata.examples.length > 0 && (
              <div className="glass-panel p-5 rounded-2xl space-y-3">
                <div className="flex items-center space-x-2 text-xs font-semibold text-foreground uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Interactive Examples & Presets</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {metadata.examples.map((ex, idx) => (
                    <div
                      key={idx}
                      onClick={() => onLoadExample && onLoadExample(ex.input)}
                      className="p-3 rounded-xl bg-muted/40 hover:bg-muted border border-border/60 cursor-pointer transition-colors"
                    >
                      <div className="text-xs font-semibold text-foreground mb-1">{ex.title}</div>
                      <div className="text-[11px] font-mono text-muted-foreground truncate">{ex.input}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Ad Slot between Tool & FAQ */}
            <AdPlaceholder slot="between-faq" />

            {/* FAQ Accordion Section */}
            {metadata.faqs && metadata.faqs.length > 0 && (
              <div className="glass-panel p-6 rounded-2xl space-y-4">
                <div className="flex items-center space-x-2 text-sm font-bold text-foreground">
                  <HelpCircle className="w-4 h-4 text-indigo-500" />
                  <h2>Frequently Asked Questions</h2>
                </div>
                <div className="divide-y divide-border/60">
                  {metadata.faqs.map((faq, idx) => (
                    <div key={idx} className="py-3">
                      <button
                        onClick={() => toggleFaq(idx)}
                        className="flex items-center justify-between w-full text-left text-xs sm:text-sm font-semibold text-foreground hover:text-primary transition-colors"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`} />
                      </button>
                      {activeFaq === idx && (
                        <p className="mt-2 text-xs text-muted-foreground leading-relaxed animate-fade-in">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Keyboard Shortcuts Card */}
            <div className="glass-panel p-4 rounded-2xl space-y-3">
              <div className="flex items-center space-x-2 text-xs font-semibold text-foreground uppercase tracking-wider">
                <Keyboard className="w-4 h-4 text-primary" />
                <span>Shortcuts</span>
              </div>
              <div className="space-y-2 text-xs text-muted-foreground font-mono">
                <div className="flex justify-between items-center">
                  <span>Copy Result</span>
                  <kbd className="px-1.5 py-0.5 bg-card rounded border border-border/80 text-[10px]">Ctrl+Shift+C</kbd>
                </div>
                <div className="flex justify-between items-center">
                  <span>Reset Tool</span>
                  <kbd className="px-1.5 py-0.5 bg-card rounded border border-border/80 text-[10px]">Ctrl+Shift+R</kbd>
                </div>
                <div className="flex justify-between items-center">
                  <span>Quick Search</span>
                  <kbd className="px-1.5 py-0.5 bg-card rounded border border-border/80 text-[10px]">⌘K or /</kbd>
                </div>
              </div>
            </div>

            {/* Sidebar Ad Placement */}
            <AdPlaceholder slot="sidebar" />

            {/* Related Tools */}
            {relatedTools.length > 0 && (
              <div className="glass-panel p-4 rounded-2xl space-y-3">
                <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider">
                  Related Utilities
                </h3>
                <div className="space-y-2">
                  {relatedTools.map((rt) => (
                    <Link
                      key={rt.id}
                      to={`/tools/${rt.slug}`}
                      className="flex items-center justify-between p-2.5 rounded-xl hover:bg-muted/60 border border-transparent hover:border-border/60 transition-colors group"
                    >
                      <div className="flex items-center space-x-2.5 truncate">
                        <DynamicIcon name={rt.icon} className="w-4 h-4 text-primary shrink-0" />
                        <span className="text-xs font-medium text-foreground truncate">{rt.title}</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
