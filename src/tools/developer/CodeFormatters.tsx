import React, { useState } from 'react';
import { format as formatSql } from 'sql-formatter';
import yaml from 'js-yaml';

export const CodeFormatterComponent: React.FC<{ lang: 'sql' | 'yaml' | 'html' | 'css' | 'xml' }> = ({ lang }) => {
  const [input, setInput] = useState(() => {
    switch (lang) {
      case 'sql': return 'SELECT u.id, u.name, o.total FROM users u JOIN orders o ON u.id = o.user_id WHERE o.total > 100 ORDER BY o.total DESC;';
      case 'yaml': return 'name: Albasti Platform\nversion: 1.0\nservices:\n  web:\n    image: nginx:latest\n    ports:\n      - "80:80"';
      case 'html': return '<div><h1>Title</h1><p>Paragraph text</p><ul><li>Item 1</li></ul></div>';
      case 'css': return 'body{margin:0;padding:0;background:#000;color:#fff;}h1{font-size:2rem;}';
      case 'xml': return '<note><to>User</to><from>Albasti</from><heading>Reminder</heading><body>Free tools online</body></note>';
    }
  });

  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    try {
      if (!input.trim()) {
        setOutput('');
        setError(null);
        return;
      }
      if (lang === 'sql') {
        setOutput(formatSql(input, { language: 'sql', tabWidth: 2 }));
      } else if (lang === 'yaml') {
        const obj = yaml.load(input);
        setOutput(yaml.dump(obj, { indent: 2 }));
      } else if (lang === 'html' || lang === 'xml') {
        // Pretty format XML / HTML
        let formatted = '';
        let indent = '';
        const tab = '  ';
        input.split(/>\s*</).forEach((node) => {
          if (node.match(/^\/\w/)) indent = indent.substring(tab.length);
          formatted += indent + '<' + node + '>\r\n';
          if (node.match(/^<?\w[^>]*[^\/]$/) && !node.startsWith('input') && !node.startsWith('img') && !node.startsWith('br')) {
            indent += tab;
          }
        });
        setOutput(formatted.substring(1, formatted.length - 3));
      } else if (lang === 'css') {
        setOutput(input.replace(/\{/g, ' {\n  ').replace(/;/g, ';\n  ').replace(/\}/g, '\n}\n').replace(/\n\s*\n/g, '\n'));
      }
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Formatting failed');
    }
  }, [input, lang]);

  return (
    <div className="space-y-4">
      {error && (
        <div className="p-3 rounded-xl bg-destructive/10 text-destructive text-xs font-mono">
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Input {lang.toUpperCase()}</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-80 p-3 font-mono text-xs bg-card border border-border rounded-xl focus:outline-none"
          />
        </div>
        <div>
          <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Formatted {lang.toUpperCase()}</label>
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
