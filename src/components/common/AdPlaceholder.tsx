import React from 'react';

interface AdPlaceholderProps {
  slot?: 'below-hero' | 'sidebar' | 'between-faq' | 'footer';
  className?: string;
}

export const AdPlaceholder: React.FC<AdPlaceholderProps> = ({ slot = 'below-hero', className = '' }) => {
  const adClientId = import.meta.env.VITE_ADSENSE_CLIENT_ID;

  if (adClientId) {
    return (
      <div className={`my-6 text-center overflow-hidden rounded-xl border border-border/40 bg-muted/20 p-2 ${className}`}>
        <ins
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client={adClientId}
          data-ad-slot={slot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    );
  }

  // Placeholder render for layout stability & reservation
  return (
    <div className={`my-6 w-full flex flex-col items-center justify-center border border-dashed border-border/60 bg-muted/10 rounded-xl p-4 transition-colors ${className}`}>
      <span className="text-[10px] uppercase tracking-wider text-muted-foreground/60 font-mono mb-1">
        Sponsored Advertisement
      </span>
      <div className="text-xs text-muted-foreground/40 font-mono">
        {slot === 'sidebar' ? '300 x 250 Ad Space' : 'Responsive Leaderboard Ad Space'}
      </div>
    </div>
  );
};
