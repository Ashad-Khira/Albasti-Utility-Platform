import React, { useState } from 'react';
import * as diff from 'diff';

// --- Case Converter ---
export const CaseConverterComponent: React.FC = () => {
  const [text, setText] = useState('Albasti Utility Platform - Fast and Free Tools');

  const toCamel = (str: string) => str.replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => index === 0 ? word.toLowerCase() : word.toUpperCase()).replace(/\s+/g, '');
  const toSnake = (str: string) => str.match(/[A-Z]{2,}(?=[A-Z][a-z]+[0-9]*|\b)|[A-Z]?[a-z]+[0-9]*|[A-Z]|[0-9]+/g)?.map(x => x.toLowerCase()).join('_') || '';
  const toKebab = (str: string) => str.match(/[A-Z]{2,}(?=[A-Z][a-z]+[0-9]*|\b)|[A-Z]?[a-z]+[0-9]*|[A-Z]|[0-9]+/g)?.map(x => x.toLowerCase()).join('-') || '';
  const toPascal = (str: string) => str.replace(/(?:^\w|[A-Z]|\b\w)/g, (word) => word.toUpperCase()).replace(/\s+/g, '');

  return (
    <div className="space-y-4">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type or paste your text here..."
        className="w-full h-32 p-3 font-mono text-xs bg-card border border-border rounded-xl focus:outline-none"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        <div className="p-3 bg-muted/20 border border-border rounded-xl">
          <span className="text-[10px] uppercase font-mono text-muted-foreground block mb-1">UPPERCASE</span>
          <div className="font-mono text-xs text-foreground truncate">{text.toUpperCase()}</div>
        </div>
        <div className="p-3 bg-muted/20 border border-border rounded-xl">
          <span className="text-[10px] uppercase font-mono text-muted-foreground block mb-1">lowercase</span>
          <div className="font-mono text-xs text-foreground truncate">{text.toLowerCase()}</div>
        </div>
        <div className="p-3 bg-muted/20 border border-border rounded-xl">
          <span className="text-[10px] uppercase font-mono text-muted-foreground block mb-1">camelCase</span>
          <div className="font-mono text-xs text-foreground truncate">{toCamel(text)}</div>
        </div>
        <div className="p-3 bg-muted/20 border border-border rounded-xl">
          <span className="text-[10px] uppercase font-mono text-muted-foreground block mb-1">snake_case</span>
          <div className="font-mono text-xs text-foreground truncate">{toSnake(text)}</div>
        </div>
        <div className="p-3 bg-muted/20 border border-border rounded-xl">
          <span className="text-[10px] uppercase font-mono text-muted-foreground block mb-1">kebab-case</span>
          <div className="font-mono text-xs text-foreground truncate">{toKebab(text)}</div>
        </div>
        <div className="p-3 bg-muted/20 border border-border rounded-xl">
          <span className="text-[10px] uppercase font-mono text-muted-foreground block mb-1">PascalCase</span>
          <div className="font-mono text-xs text-foreground truncate">{toPascal(text)}</div>
        </div>
      </div>
    </div>
  );
};

// --- Word & Character Counter ---
export const WordCounterComponent: React.FC = () => {
  const [text, setText] = useState('');

  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s+/g, '').length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const lines = text.trim() ? text.split('\n').length : 0;
  const readingTime = Math.ceil(words / 200);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
        <div className="p-3 bg-primary/10 border border-primary/20 rounded-xl">
          <div className="text-xl font-extrabold text-primary">{words}</div>
          <div className="text-[10px] uppercase font-mono text-muted-foreground">Words</div>
        </div>
        <div className="p-3 bg-muted/30 border border-border rounded-xl">
          <div className="text-xl font-extrabold text-foreground">{characters}</div>
          <div className="text-[10px] uppercase font-mono text-muted-foreground">Characters</div>
        </div>
        <div className="p-3 bg-muted/30 border border-border rounded-xl">
          <div className="text-xl font-extrabold text-foreground">{charactersNoSpaces}</div>
          <div className="text-[10px] uppercase font-mono text-muted-foreground">No Spaces</div>
        </div>
        <div className="p-3 bg-muted/30 border border-border rounded-xl">
          <div className="text-xl font-extrabold text-foreground">{lines}</div>
          <div className="text-[10px] uppercase font-mono text-muted-foreground">Lines</div>
        </div>
        <div className="p-3 bg-muted/30 border border-border rounded-xl">
          <div className="text-xl font-extrabold text-foreground">{readingTime}m</div>
          <div className="text-[10px] uppercase font-mono text-muted-foreground">Reading Time</div>
        </div>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type or paste your content here..."
        className="w-full h-64 p-3 font-mono text-xs bg-card border border-border rounded-xl focus:outline-none"
      />
    </div>
  );
};

// --- Text Diff Checker ---
export const TextDiffCheckerComponent: React.FC = () => {
  const [original, setOriginal] = useState('const user = "Alice";\nconsole.log(user);');
  const [modified, setModified] = useState('const user = "Bob";\nconsole.log("User: " + user);');

  const diffResult = diff.diffLines(original, modified);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Original Text</label>
          <textarea
            value={original}
            onChange={(e) => setOriginal(e.target.value)}
            className="w-full h-44 p-3 font-mono text-xs bg-card border border-border rounded-xl focus:outline-none"
          />
        </div>
        <div>
          <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Modified Text</label>
          <textarea
            value={modified}
            onChange={(e) => setModified(e.target.value)}
            className="w-full h-44 p-3 font-mono text-xs bg-card border border-border rounded-xl focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Diff Visualizer</label>
        <div className="p-4 font-mono text-xs bg-muted/20 border border-border rounded-xl min-h-[160px] overflow-x-auto space-y-1">
          {diffResult.map((part, index) => {
            const color = part.added ? 'bg-emerald-500/20 text-emerald-400 border-l-2 border-emerald-500' : part.removed ? 'bg-destructive/20 text-destructive border-l-2 border-destructive' : 'text-muted-foreground';
            const prefix = part.added ? '+ ' : part.removed ? '- ' : '  ';
            return (
              <div key={index} className={`px-2 py-0.5 whitespace-pre-wrap ${color}`}>
                {part.value.split('\n').map((line, lIdx) => (
                  line ? <div key={lIdx}>{prefix}{line}</div> : null
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
