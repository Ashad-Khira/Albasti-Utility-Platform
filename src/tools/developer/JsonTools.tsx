import React, { useState } from 'react';
import { Copy, Trash2, CheckCircle, AlertTriangle, ArrowRightLeft } from 'lucide-react';

// --- JSON Formatter & Minifier & Validator ---
export const JsonFormatterComponent: React.FC = () => {
  const [input, setInput] = useState('{\n  "name": "Albasti Utility Platform",\n  "version": 1,\n  "status": "production",\n  "features": ["Fast", "Free", "Privacy First"]\n}');
  const [indent, setIndent] = useState<number>(2);
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleFormat = () => {
    try {
      if (!input.trim()) {
        setOutput('');
        setError(null);
        return;
      }
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, indent));
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Invalid JSON syntax');
    }
  };

  const handleMinify = () => {
    try {
      if (!input.trim()) return;
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Invalid JSON syntax');
    }
  };

  React.useEffect(() => {
    handleFormat();
  }, [input, indent]);

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-muted/30 rounded-xl border border-border/60">
        <div className="flex items-center space-x-3 text-xs">
          <label className="font-semibold text-foreground">Indent Spacing:</label>
          <select
            value={indent}
            onChange={(e) => setIndent(Number(e.target.value))}
            className="px-2.5 py-1 bg-card border border-border rounded-lg text-xs font-mono"
          >
            <option value={2}>2 Spaces</option>
            <option value={4}>4 Spaces</option>
            <option value={0}>Minified (0 Spaces)</option>
          </select>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleMinify}
            className="px-3 py-1.5 text-xs font-medium bg-muted hover:bg-muted/80 text-foreground rounded-lg border border-border transition-colors"
          >
            Minify JSON
          </button>
        </div>
      </div>

      {/* Validation Status */}
      {error ? (
        <div className="flex items-center space-x-2 p-3 rounded-xl bg-destructive/10 text-destructive border border-destructive/20 text-xs font-mono">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Error: {error}</span>
        </div>
      ) : input.trim() ? (
        <div className="flex items-center space-x-2 p-3 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xs font-mono">
          <CheckCircle className="w-4 h-4 shrink-0" />
          <span>Valid JSON Structure</span>
        </div>
      ) : null}

      {/* Input / Output Editors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="flex justify-between items-center mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">
            <span>Input JSON</span>
            <button onClick={() => setInput('')} className="hover:text-foreground">Clear</button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste your JSON here..."
            className="w-full h-80 p-3 font-mono text-xs bg-card border border-border rounded-xl focus:outline-none focus:ring-1 focus:ring-primary resize-y"
          />
        </div>
        <div>
          <div className="flex justify-between items-center mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">
            <span>Formatted Output</span>
            <span>{output.length} characters</span>
          </div>
          <textarea
            readOnly
            value={output}
            placeholder="Formatted result will appear here..."
            className="w-full h-80 p-3 font-mono text-xs bg-muted/20 border border-border rounded-xl focus:outline-none resize-y"
          />
        </div>
      </div>
    </div>
  );
};

// --- CSV <-> JSON Converter ---
export const CsvJsonConverterComponent: React.FC<{ mode: 'csv-to-json' | 'json-to-csv' }> = ({ mode }) => {
  const [input, setInput] = useState(
    mode === 'csv-to-json'
      ? 'id,name,role,country\n1,Alice,Engineer,USA\n2,Bob,Designer,Canada'
      : '[\n  {"id": 1, "name": "Alice", "role": "Engineer"},\n  {"id": 2, "name": "Bob", "role": "Designer"}\n]'
  );
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    try {
      if (!input.trim()) {
        setOutput('');
        setError(null);
        return;
      }

      if (mode === 'csv-to-json') {
        const lines = input.trim().split('\n');
        if (lines.length === 0) return;
        const headers = lines[0].split(',').map((h) => h.trim().replace(/^"(.*)"$/, '$1'));
        const result = [];
        for (let i = 1; i < lines.length; i++) {
          if (!lines[i].trim()) continue;
          const currentline = lines[i].split(',').map((cell) => cell.trim().replace(/^"(.*)"$/, '$1'));
          const obj: Record<string, string> = {};
          headers.forEach((h, index) => {
            obj[h] = currentline[index] || '';
          });
          result.push(obj);
        }
        setOutput(JSON.stringify(result, null, 2));
      } else {
        const parsed = JSON.parse(input);
        if (!Array.isArray(parsed) || parsed.length === 0) {
          throw new Error('Input must be a non-empty array of objects');
        }
        const headers = Array.from(new Set(parsed.flatMap((item) => Object.keys(item))));
        const csvRows = [headers.join(',')];
        for (const row of parsed) {
          const values = headers.map((header) => {
            const val = row[header] !== undefined ? row[header] : '';
            const escaped = ('' + val).replace(/"/g, '""');
            return `"${escaped}"`;
          });
          csvRows.push(values.join(','));
        }
        setOutput(csvRows.join('\n'));
      }
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Conversion error');
    }
  }, [input, mode]);

  return (
    <div className="space-y-4">
      {error && (
        <div className="p-3 rounded-xl bg-destructive/10 text-destructive text-xs font-mono">
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">
            {mode === 'csv-to-json' ? 'Input CSV' : 'Input JSON Array'}
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-80 p-3 font-mono text-xs bg-card border border-border rounded-xl focus:outline-none"
          />
        </div>
        <div>
          <div className="mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">
            {mode === 'csv-to-json' ? 'Converted JSON' : 'Converted CSV'}
          </div>
          <textarea
            readOnly
            value={output}
            className="w-full h-80 p-3 font-mono text-xs bg-muted/20 border border-border rounded-xl focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};
