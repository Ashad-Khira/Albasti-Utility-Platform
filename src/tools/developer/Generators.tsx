import React, { useState } from 'react';
import CryptoJS from 'crypto-js';
import cronstrue from 'cronstrue';
import { RefreshCw, Copy, Check } from 'lucide-react';

// --- UUID Generator ---
export const UuidGeneratorComponent: React.FC = () => {
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [uuids, setUuids] = useState<string[]>([]);

  const generateUuids = () => {
    const list: string[] = [];
    for (let i = 0; i < count; i++) {
      let u = crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      });
      if (uppercase) u = u.toUpperCase();
      list.push(u);
    }
    setUuids(list);
  };

  React.useEffect(() => {
    generateUuids();
  }, [count, uppercase]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-muted/30 rounded-xl border border-border/60">
        <div className="flex items-center space-x-4 text-xs font-medium">
          <label className="flex items-center space-x-2">
            <span>Quantity:</span>
            <input
              type="number"
              min={1}
              max={100}
              value={count}
              onChange={(e) => setCount(Math.max(1, Math.min(100, Number(e.target.value))))}
              className="w-16 px-2 py-1 bg-card border border-border rounded-lg text-center"
            />
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)}
              className="rounded text-primary"
            />
            <span>Uppercase</span>
          </label>
        </div>
        <button
          onClick={generateUuids}
          className="flex items-center space-x-1.5 px-3 py-1.5 bg-primary text-primary-foreground text-xs font-semibold rounded-lg hover:bg-primary/90 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Regenerate</span>
        </button>
      </div>

      <textarea
        readOnly
        value={uuids.join('\n')}
        className="w-full h-64 p-3 font-mono text-xs bg-muted/20 border border-border rounded-xl focus:outline-none"
      />
    </div>
  );
};

// --- Password Generator ---
export const PasswordGeneratorComponent: React.FC = () => {
  const [length, setLength] = useState(16);
  const [useUpper, setUseUpper] = useState(true);
  const [useLower, setUseLower] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [password, setPassword] = useState('');

  const generatePassword = () => {
    let chars = '';
    if (useUpper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (useLower) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (useNumbers) chars += '0123456789';
    if (useSymbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';

    if (!chars) {
      setPassword('Select at least one character set');
      return;
    }

    let pass = '';
    for (let i = 0; i < length; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(pass);
  };

  React.useEffect(() => {
    generatePassword();
  }, [length, useUpper, useLower, useNumbers, useSymbols]);

  return (
    <div className="space-y-4">
      <div className="p-4 bg-muted/20 border border-border rounded-xl space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-muted-foreground uppercase font-mono">Length: {length}</span>
          <input
            type="range"
            min={6}
            max={64}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-48 accent-primary"
          />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <label className="flex items-center space-x-2">
            <input type="checkbox" checked={useUpper} onChange={(e) => setUseUpper(e.target.checked)} className="rounded" />
            <span>A-Z (Uppercase)</span>
          </label>
          <label className="flex items-center space-x-2">
            <input type="checkbox" checked={useLower} onChange={(e) => setUseLower(e.target.checked)} className="rounded" />
            <span>a-z (Lowercase)</span>
          </label>
          <label className="flex items-center space-x-2">
            <input type="checkbox" checked={useNumbers} onChange={(e) => setUseNumbers(e.target.checked)} className="rounded" />
            <span>0-9 (Numbers)</span>
          </label>
          <label className="flex items-center space-x-2">
            <input type="checkbox" checked={useSymbols} onChange={(e) => setUseSymbols(e.target.checked)} className="rounded" />
            <span>!@#$ (Symbols)</span>
          </label>
        </div>
      </div>

      <div className="flex items-center justify-between p-4 bg-card border border-border rounded-xl">
        <span className="font-mono text-base font-bold text-primary tracking-wider break-all">{password}</span>
        <button
          onClick={generatePassword}
          className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

// --- Hash Generator (MD5, SHA1, SHA256) ---
export const HashGeneratorComponent: React.FC = () => {
  const [text, setText] = useState('Albasti Utility Platform');
  const [md5, setMd5] = useState('');
  const [sha1, setSha1] = useState('');
  const [sha256, setSha256] = useState('');

  React.useEffect(() => {
    if (!text) {
      setMd5('');
      setSha1('');
      setSha256('');
      return;
    }
    setMd5(CryptoJS.MD5(text).toString());
    setSha1(CryptoJS.SHA1(text).toString());
    setSha256(CryptoJS.SHA256(text).toString());
  }, [text]);

  return (
    <div className="space-y-4">
      <div>
        <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Input Text</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full h-24 p-3 font-mono text-xs bg-card border border-border rounded-xl focus:outline-none"
        />
      </div>
      <div className="space-y-3">
        <div>
          <span className="text-xs font-semibold text-indigo-500 font-mono">MD5 Hash</span>
          <input readOnly value={md5} className="w-full mt-1 p-2 font-mono text-xs bg-muted/20 border border-border rounded-lg" />
        </div>
        <div>
          <span className="text-xs font-semibold text-purple-500 font-mono">SHA-1 Hash</span>
          <input readOnly value={sha1} className="w-full mt-1 p-2 font-mono text-xs bg-muted/20 border border-border rounded-lg" />
        </div>
        <div>
          <span className="text-xs font-semibold text-emerald-500 font-mono">SHA-256 Hash</span>
          <input readOnly value={sha256} className="w-full mt-1 p-2 font-mono text-xs bg-muted/20 border border-border rounded-lg" />
        </div>
      </div>
    </div>
  );
};

// --- Cron Expression Generator ---
export const CronGeneratorComponent: React.FC = () => {
  const [cron, setCron] = useState('*/5 * * * *');
  const [explanation, setExplanation] = useState('');

  React.useEffect(() => {
    try {
      setExplanation(cronstrue.toString(cron));
    } catch {
      setExplanation('Invalid Cron Expression format');
    }
  }, [cron]);

  const presets = [
    { label: 'Every 5 Minutes', expr: '*/5 * * * *' },
    { label: 'Every Hour', expr: '0 * * * *' },
    { label: 'Every Day at Midnight', expr: '0 0 * * *' },
    { label: 'Every Monday at 9 AM', expr: '0 9 * * 1' },
  ];

  return (
    <div className="space-y-4">
      <div>
        <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Cron Expression</label>
        <input
          type="text"
          value={cron}
          onChange={(e) => setCron(e.target.value)}
          className="w-full p-3 font-mono text-sm bg-card border border-border rounded-xl focus:outline-none"
        />
      </div>

      <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl">
        <span className="text-xs uppercase font-mono text-primary font-semibold block mb-1">Human Readable Schedule</span>
        <span className="text-sm font-semibold text-foreground">{explanation}</span>
      </div>

      <div>
        <span className="text-xs font-semibold text-muted-foreground uppercase font-mono block mb-2">Common Presets</span>
        <div className="flex flex-wrap gap-2">
          {presets.map((p) => (
            <button
              key={p.expr}
              onClick={() => setCron(p.expr)}
              className="px-3 py-1.5 text-xs bg-muted hover:bg-muted/80 border border-border rounded-lg text-foreground font-mono"
            >
              {p.label} ({p.expr})
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
