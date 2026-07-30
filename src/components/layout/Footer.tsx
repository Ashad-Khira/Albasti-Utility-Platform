import React from "react";
import { Link } from "react-router-dom";
import {
  Wrench,
  Github,
  Heart,
  Shield,
  FileText,
  Mail,
  HelpCircle,
  MapPin,
  MessageCircleMore,
} from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border/80 bg-card/60 pt-12 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-border/60">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2">
              <div className="p-1.5 rounded-lg bg-indigo-600 text-white">
                <Wrench className="w-4 h-4" />
              </div>
              <span className="font-bold text-base tracking-tight text-foreground">
                Albasti<span className="text-indigo-500 font-extrabold"></span>
              </span>
            </Link>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Fast, secure, privacy-friendly online utility tools for
              developers, creators, students, and professionals worldwide. 100%
              Client-Side.
            </p>
            <div className="flex items-center space-x-3 text-muted-foreground pt-1">
              <a
                href="https://t.me/web_harvester"
                target="_blank"
                rel="noreferrer"
                className="hover:text-foreground transition-colors"
              >
                <MessageCircleMore className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Categories */}
          <div>
            <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">
              Categories
            </h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <Link
                  to="/category/developer"
                  className="hover:text-primary transition-colors"
                >
                  Developer Tools
                </Link>
              </li>
              <li>
                <Link
                  to="/category/finance"
                  className="hover:text-primary transition-colors"
                >
                  Finance Calculators
                </Link>
              </li>
              <li>
                <Link
                  to="/category/ai"
                  className="hover:text-primary transition-colors"
                >
                  AI Utilities
                </Link>
              </li>
              <li>
                <Link
                  to="/tools"
                  className="hover:text-primary transition-colors"
                >
                  All 60+ Tools
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Tools */}
          <div>
            <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">
              Popular Utilities
            </h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <Link
                  to="/tools/json-formatter"
                  className="hover:text-primary transition-colors"
                >
                  JSON Formatter & Validator
                </Link>
              </li>
              <li>
                <Link
                  to="/tools/jwt-decoder"
                  className="hover:text-primary transition-colors"
                >
                  JWT Token Decoder
                </Link>
              </li>
              <li>
                <Link
                  to="/tools/gst-calculator"
                  className="hover:text-primary transition-colors"
                >
                  GST Calculator
                </Link>
              </li>
              <li>
                <Link
                  to="/tools/emi-calculator"
                  className="hover:text-primary transition-colors"
                >
                  Loan EMI Calculator
                </Link>
              </li>
              <li>
                <Link
                  to="/tools/token-estimator"
                  className="hover:text-primary transition-colors"
                >
                  AI Token Estimator
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Platform Links */}
          <div>
            <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">
              Company & Legal
            </h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <Link
                  to="/about"
                  className="hover:text-primary transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy"
                  className="hover:text-primary transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="hover:text-primary transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  to="/disclaimer"
                  className="hover:text-primary transition-colors"
                >
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-primary transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  className="hover:text-primary transition-colors"
                >
                  Sitemap (XML)
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-muted-foreground space-y-2 sm:space-y-0">
          <div>
            © {new Date().getFullYear()} Albasti Utility Platform. All rights
            reserved. Initial Domain: albasti.qzz.io
          </div>
          <div className="flex items-center space-x-1">
            <span>Built with precision & privacy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
