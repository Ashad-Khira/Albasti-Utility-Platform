import React, { useState } from 'react';

// --- Unix Timestamp Converter ---
export const UnixTimestampConverterComponent: React.FC = () => {
  const [timestamp, setTimestamp] = useState<string>(Math.floor(Date.now() / 1000).toString());
  const [isoDate, setIsoDate] = useState('');
  const [utcDate, setUtcDate] = useState('');
  const [localDate, setLocalDate] = useState('');

  React.useEffect(() => {
    try {
      const num = Number(timestamp);
      if (isNaN(num) || num <= 0) return;
      const date = new Date(num > 100000000000 ? num : num * 1000);
      setIsoDate(date.toISOString());
      setUtcDate(date.toUTCString());
      setLocalDate(date.toLocaleString());
    } catch {}
  }, [timestamp]);

  const handleCurrent = () => {
    setTimestamp(Math.floor(Date.now() / 1000).toString());
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-3">
        <input
          type="text"
          value={timestamp}
          onChange={(e) => setTimestamp(e.target.value)}
          placeholder="Unix timestamp (e.g. 1700000000)..."
          className="w-full p-3 font-mono text-sm bg-card border border-border rounded-xl focus:outline-none"
        />
        <button
          onClick={handleCurrent}
          className="px-4 py-3 bg-primary text-primary-foreground text-xs font-semibold rounded-xl hover:bg-primary/90 transition-colors whitespace-nowrap"
        >
          Current Epoch
        </button>
      </div>

      <div className="space-y-3">
        <div className="p-3 bg-muted/20 border border-border rounded-xl">
          <span className="text-[10px] uppercase font-mono text-muted-foreground block mb-1">ISO 8601 String</span>
          <div className="font-mono text-xs text-foreground font-semibold">{isoDate}</div>
        </div>
        <div className="p-3 bg-muted/20 border border-border rounded-xl">
          <span className="text-[10px] uppercase font-mono text-muted-foreground block mb-1">UTC Time</span>
          <div className="font-mono text-xs text-foreground font-semibold">{utcDate}</div>
        </div>
        <div className="p-3 bg-muted/20 border border-border rounded-xl">
          <span className="text-[10px] uppercase font-mono text-muted-foreground block mb-1">Local Time</span>
          <div className="font-mono text-xs text-foreground font-semibold">{localDate}</div>
        </div>
      </div>
    </div>
  );
};

// --- Color Converter ---
export const ColorConverterComponent: React.FC = () => {
  const [hex, setHex] = useState('#6366f1');

  const hexToRgb = (h: string) => {
    let cleanHex = h.replace('#', '');
    if (cleanHex.length === 3) cleanHex = cleanHex.split('').map((c) => c + c).join('');
    const num = parseInt(cleanHex, 16);
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
  };

  const rgbToHsl = (r: number, g: number, b: number) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
  };

  const rgb = hexToRgb(hex);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-4">
        <input
          type="color"
          value={hex}
          onChange={(e) => setHex(e.target.value)}
          className="w-14 h-14 rounded-xl cursor-pointer border-0 bg-transparent"
        />
        <input
          type="text"
          value={hex}
          onChange={(e) => setHex(e.target.value)}
          className="w-48 p-3 font-mono text-sm bg-card border border-border rounded-xl focus:outline-none uppercase"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 bg-muted/20 border border-border rounded-xl">
          <span className="text-[10px] uppercase font-mono text-muted-foreground block mb-1">HEX</span>
          <span className="font-mono text-xs font-bold text-foreground">{hex}</span>
        </div>
        <div className="p-3 bg-muted/20 border border-border rounded-xl">
          <span className="text-[10px] uppercase font-mono text-muted-foreground block mb-1">RGB</span>
          <span className="font-mono text-xs font-bold text-foreground">rgb({rgb.r}, {rgb.g}, {rgb.b})</span>
        </div>
        <div className="p-3 bg-muted/20 border border-border rounded-xl">
          <span className="text-[10px] uppercase font-mono text-muted-foreground block mb-1">HSL</span>
          <span className="font-mono text-xs font-bold text-foreground">hsl({hsl.h}, {hsl.s}%, {hsl.l}%)</span>
        </div>
      </div>
    </div>
  );
};

// --- Regex Tester ---
export const RegexTesterComponent: React.FC = () => {
  const [pattern, setPattern] = useState('[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}');
  const [flags, setFlags] = useState('g');
  const [text, setText] = useState('Contact support@albasti.qzz.io or sales@albasti.com for assistance.');
  const [matches, setMatches] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    try {
      if (!pattern || !text) {
        setMatches([]);
        setError(null);
        return;
      }
      const re = new RegExp(pattern, flags);
      const found = text.match(re);
      setMatches(found || []);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Invalid Regular Expression');
    }
  }, [pattern, flags, text]);

  return (
    <div className="space-y-4">
      <div className="flex space-x-2">
        <input
          type="text"
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
          placeholder="Regex pattern..."
          className="w-full p-3 font-mono text-xs bg-card border border-border rounded-xl focus:outline-none"
        />
        <input
          type="text"
          value={flags}
          onChange={(e) => setFlags(e.target.value)}
          placeholder="flags"
          className="w-20 p-3 font-mono text-xs bg-card border border-border rounded-xl focus:outline-none text-center"
        />
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-destructive/10 text-destructive text-xs font-mono">
          {error}
        </div>
      )}

      <div>
        <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Test String</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full h-32 p-3 font-mono text-xs bg-card border border-border rounded-xl focus:outline-none"
        />
      </div>

      <div>
        <div className="mb-1 text-xs font-semibold text-emerald-500 uppercase font-mono">Matches ({matches.length})</div>
        <div className="p-3 bg-muted/20 border border-border rounded-xl space-y-1 font-mono text-xs">
          {matches.length === 0 ? (
            <span className="text-muted-foreground italic">No matches found</span>
          ) : (
            matches.map((m, idx) => (
              <div key={idx} className="p-1.5 bg-emerald-500/10 text-emerald-400 rounded">
                Match {idx + 1}: "{m}"
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
