import React from 'react';
import { SEOHead } from '@/components/seo/SEOHead';
import { Shield, Lock, FileText, HelpCircle, Mail, Wrench } from 'lucide-react';

export const AboutPage: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 py-12 space-y-6">
    <SEOHead title="About Us | Albasti Utility Platform" description="Learn about Albasti Utility Platform - free, sub-millisecond client-side tools." />
    <h1 className="text-3xl font-extrabold text-foreground">About Albasti Utility Platform</h1>
    <div className="glass-panel p-6 rounded-2xl space-y-4 text-sm text-muted-foreground leading-relaxed">
      <p>
        Albasti Utility Platform was built to provide developer tools, financial calculators, and AI utilities directly in the browser without friction, ads overload, or privacy compromise.
      </p>
      <h2 className="text-lg font-bold text-foreground pt-2">Core Principles</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Sub-Millisecond Execution:</strong> All calculations execute client-side in WebSockets or WebAssembly.</li>
        <li><strong>Zero Data Harvesting:</strong> Your inputs, tokens, passwords, and JSON never touch a server.</li>
        <li><strong>Free & Accessible:</strong> Built with WCAG standards for accessibility and screen reader support.</li>
      </ul>
    </div>
  </div>
);

export const PrivacyPage: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 py-12 space-y-6">
    <SEOHead title="Privacy Policy | Albasti Utility Platform" description="Privacy policy for Albasti Utility Platform." />
    <h1 className="text-3xl font-extrabold text-foreground">Privacy Policy</h1>
    <div className="glass-panel p-6 rounded-2xl space-y-4 text-sm text-muted-foreground leading-relaxed">
      <p>Last updated: July 2026</p>
      <p>
        Your privacy is paramount. Albasti Utility Platform operates 100% client-side inside your browser sandbox. We do not store, collect, or transmit your tool inputs or outputs.
      </p>
      <h2 className="text-base font-bold text-foreground">Analytics</h2>
      <p>
        We may collect anonymous aggregate pageview metrics via standard privacy-preserving analytics to improve site load speeds and user experience.
      </p>
    </div>
  </div>
);

export const TermsPage: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 py-12 space-y-6">
    <SEOHead title="Terms of Service | Albasti Utility Platform" description="Terms of service for Albasti Utility Platform." />
    <h1 className="text-3xl font-extrabold text-foreground">Terms of Service</h1>
    <div className="glass-panel p-6 rounded-2xl space-y-4 text-sm text-muted-foreground leading-relaxed">
      <p>
        By accessing Albasti Utility Platform, you agree to use our free online tools for lawful purposes. All tools are provided "as-is" without warranty of any kind.
      </p>
    </div>
  </div>
);

export const ContactPage: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 py-12 space-y-6">
    <SEOHead title="Contact Us | Albasti Utility Platform" description="Get in touch with the Albasti team." />
    <h1 className="text-3xl font-extrabold text-foreground">Contact Us</h1>
    <div className="glass-panel p-6 rounded-2xl space-y-4 text-sm text-muted-foreground leading-relaxed">
      <p>
        Have suggestions, feedback, or want a new tool added? Reach out directly:
      </p>
      <div className="p-4 bg-muted/30 border border-border rounded-xl font-mono text-xs text-foreground">
        Telegram: <a href="https://t.me/web_harvester" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
          https://t.me/web_harvester
        </a>
      </div>
    </div>
  </div>
);

export const DisclaimerPage: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 py-12 space-y-6">
    <SEOHead title="Disclaimer | Albasti Utility Platform" description="Disclaimer for financial and technical tools." />
    <h1 className="text-3xl font-extrabold text-foreground">Disclaimer</h1>
    <div className="glass-panel p-6 rounded-2xl space-y-4 text-sm text-muted-foreground leading-relaxed">
      <p>
        Financial calculators (GST, EMI, Interest) provide estimates for informational purposes only and should not replace certified financial advice.
      </p>
    </div>
  </div>
);
