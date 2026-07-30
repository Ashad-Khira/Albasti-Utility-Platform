import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Wrench, Search, Sun, Moon, Laptop, Github, Menu, X, ChevronDown, Sparkles, Code, DollarSign, Bot } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { SearchModal } from '@/components/common/SearchModal';

export const Navbar: React.FC = () => {
  const { theme, setTheme, isDark } = useStateContextTheme();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Global keydown for Search Modal (Cmd+K or /)
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      } else if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  return (
    <>
      <header className="glass-header border-b border-border/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand Logo */}
            <Link to="/" className="flex items-center space-x-2.5 group">
              <div className="p-2 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                <Wrench className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">
                  Albasti<span className="text-indigo-500 font-extrabold">.</span>
                </span>
                <span className="text-[10px] text-muted-foreground font-mono -mt-1 tracking-wider uppercase">Utility Platform</span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
              <Link
                to="/tools"
                className={`transition-colors hover:text-primary ${
                  location.pathname === '/tools' ? 'text-primary font-semibold' : 'text-muted-foreground'
                }`}
              >
                All Tools
              </Link>
              
              <div className="relative group">
                <button className="flex items-center space-x-1 py-2 text-muted-foreground hover:text-primary transition-colors">
                  <span>Categories</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                <div className="absolute top-full left-0 w-56 pt-2 hidden group-hover:block z-50">
                  <div className="glass-panel rounded-2xl p-2 shadow-xl border border-border">
                    <Link
                      to="/category/developer"
                      className="flex items-center space-x-3 p-2.5 rounded-xl hover:bg-muted/80 transition-colors"
                    >
                      <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-500">
                        <Code className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-foreground">Developer Tools</div>
                        <div className="text-[11px] text-muted-foreground">Formatters, Encoders, Hash</div>
                      </div>
                    </Link>
                    <Link
                      to="/category/finance"
                      className="flex items-center space-x-3 p-2.5 rounded-xl hover:bg-muted/80 transition-colors"
                    >
                      <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
                        <DollarSign className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-foreground">Finance Calculators</div>
                        <div className="text-[11px] text-muted-foreground">EMI, GST, Loan, Interest</div>
                      </div>
                    </Link>
                    <Link
                      to="/category/ai"
                      className="flex items-center space-x-3 p-2.5 rounded-xl hover:bg-muted/80 transition-colors"
                    >
                      <div className="p-2 rounded-lg bg-purple-500/10 text-purple-500">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-foreground">AI Utilities</div>
                        <div className="text-[11px] text-muted-foreground">Prompts, Tokens, Markdown</div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>

              <Link
                to="/about"
                className={`transition-colors hover:text-primary ${
                  location.pathname === '/about' ? 'text-primary font-semibold' : 'text-muted-foreground'
                }`}
              >
                About
              </Link>
            </nav>

            {/* Right Action Icons & Search Trigger */}
            <div className="flex items-center space-x-3">
              {/* Search Trigger Button */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-muted/60 hover:bg-muted border border-border/80 text-muted-foreground text-xs transition-all"
              >
                <Search className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="hidden sm:inline">Search tools...</span>
                <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-card rounded border border-border/60 text-muted-foreground">
                  ⌘K
                </kbd>
              </button>

              {/* Theme Menu Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsThemeMenuOpen(!isThemeMenuOpen)}
                  className="p-2 rounded-xl hover:bg-muted border border-border/60 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Toggle Theme"
                >
                  {isDark ? <Moon className="w-4 h-4 text-indigo-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
                </button>

                {isThemeMenuOpen && (
                  <div className="absolute right-0 mt-2 w-36 glass-panel rounded-xl p-1 shadow-xl border border-border z-50 animate-fade-in">
                    <button
                      onClick={() => { setTheme('light'); setIsThemeMenuOpen(false); }}
                      className={`flex items-center space-x-2 w-full px-3 py-2 text-xs rounded-lg transition-colors ${
                        theme === 'light' ? 'bg-primary/10 text-primary font-semibold' : 'text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      <Sun className="w-3.5 h-3.5" />
                      <span>Light</span>
                    </button>
                    <button
                      onClick={() => { setTheme('dark'); setIsThemeMenuOpen(false); }}
                      className={`flex items-center space-x-2 w-full px-3 py-2 text-xs rounded-lg transition-colors ${
                        theme === 'dark' ? 'bg-primary/10 text-primary font-semibold' : 'text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      <Moon className="w-3.5 h-3.5" />
                      <span>Dark</span>
                    </button>
                    <button
                      onClick={() => { setTheme('system'); setIsThemeMenuOpen(false); }}
                      className={`flex items-center space-x-2 w-full px-3 py-2 text-xs rounded-lg transition-colors ${
                        theme === 'system' ? 'bg-primary/10 text-primary font-semibold' : 'text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      <Laptop className="w-3.5 h-3.5" />
                      <span>System</span>
                    </button>
                  </div>
                )}
              </div>

              {/* GitHub Link */}
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="hidden sm:flex p-2 rounded-xl hover:bg-muted border border-border/60 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="GitHub Repository"
              >
                <Github className="w-4 h-4" />
              </a>

              {/* Mobile Hamburger Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-xl hover:bg-muted text-muted-foreground hover:text-foreground"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border/80 bg-card px-4 py-4 space-y-3 animate-fade-in">
            <Link
              to="/tools"
              className="block py-2 text-sm font-medium text-foreground hover:text-primary"
            >
              All Tools
            </Link>
            <div className="space-y-1 pl-2 border-l-2 border-primary/20">
              <Link to="/category/developer" className="block py-1.5 text-xs text-muted-foreground hover:text-foreground">
                Developer Tools
              </Link>
              <Link to="/category/finance" className="block py-1.5 text-xs text-muted-foreground hover:text-foreground">
                Finance Calculators
              </Link>
              <Link to="/category/ai" className="block py-1.5 text-xs text-muted-foreground hover:text-foreground">
                AI Utilities
              </Link>
            </div>
            <Link
              to="/about"
              className="block py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              About Platform
            </Link>
          </div>
        )}
      </header>

      {/* Instant Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

// Internal hook helper for cleaner state retrieval
function useStateContextTheme() {
  return useTheme();
}
