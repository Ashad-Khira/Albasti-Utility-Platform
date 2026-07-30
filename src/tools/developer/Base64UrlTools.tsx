import React, { useState } from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';

// --- Base64 & URL Encoder / Decoder ---
export const Base64UrlToolComponent: React.FC<{ type: 'base64-encode' | 'base64-decode' | 'url-encode' | 'url-decode' }> = ({ type }) => {
  const [input, setInput] = useState(() => {
    switch (type) {
      case 'base64-encode': return 'Hello Albasti Utility Platform!';
      case 'base64-decode': return 'SGVsbG8gQWxiYXN0aSBVdGlsaXR5IFBsYXRmb3JtIQ==';
      case 'url-encode': return 'https://albasti.qzz.io/tools?query=free tools&category=dev';
      case 'url-decode': return 'https%3A%2F%2Falbasti.qzz.io%2Ftools%3Fquery%3Dfree%20tools%26category%3Ddev';
    }
  });

  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    try {
      if (!input) {
        setOutput('');
        setError(null);
        return;
      }
      switch (type) {
        case 'base64-encode':
          setOutput(btoa(unescape(encodeURIComponent(input))));
          break;
        case 'base64-decode':
          setOutput(decodeURIComponent(escape(atob(input.trim()))));
          break;
        case 'url-encode':
          setOutput(encodeURIComponent(input));
          break;
        case 'url-decode':
          setOutput(decodeURIComponent(input));
          break;
      }
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Error processing string');
    }
  }, [input, type]);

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
            Input ({type.replace('-', ' ')})
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-72 p-3 font-mono text-xs bg-card border border-border rounded-xl focus:outline-none"
          />
        </div>
        <div>
          <div className="mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Output</div>
          <textarea
            readOnly
            value={output}
            className="w-full h-72 p-3 font-mono text-xs bg-muted/20 border border-border rounded-xl focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

// --- JWT Token Decoder ---
export const JwtDecoderComponent: React.FC = () => {
  const [jwt, setJwt] = useState(
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFsaWNlIERvZSI6ImFkbWluIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c'
  );
  const [header, setHeader] = useState('');
  const [payload, setPayload] = useState('');
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    try {
      if (!jwt.trim()) {
        setHeader('');
        setPayload('');
        setError(null);
        return;
      }
      const parts = jwt.trim().split('.');
      if (parts.length < 2) {
        throw new Error('Invalid JWT format (must have 3 dot-separated parts)');
      }

      const decodePart = (str: string) => {
        const base64 = str.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
          atob(base64)
            .split('')
            .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join('')
        );
        return JSON.stringify(JSON.parse(jsonPayload), null, 2);
      };

      setHeader(decodePart(parts[0]));
      setPayload(decodePart(parts[1]));
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to decode JWT');
    }
  }, [jwt]);

  return (
    <div className="space-y-4">
      <div>
        <div className="mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Encoded JWT Token</div>
        <textarea
          value={jwt}
          onChange={(e) => setJwt(e.target.value)}
          placeholder="Paste your JWT here (header.payload.signature)..."
          className="w-full h-24 p-3 font-mono text-xs bg-card border border-border rounded-xl focus:outline-none"
        />
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-destructive/10 text-destructive text-xs font-mono">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="mb-1 text-xs font-semibold text-indigo-500 uppercase font-mono">Decoded Header</div>
          <textarea
            readOnly
            value={header}
            className="w-full h-64 p-3 font-mono text-xs bg-muted/20 border border-border rounded-xl focus:outline-none"
          />
        </div>
        <div>
          <div className="mb-1 text-xs font-semibold text-purple-500 uppercase font-mono">Decoded Payload</div>
          <textarea
            readOnly
            value={payload}
            className="w-full h-64 p-3 font-mono text-xs bg-muted/20 border border-border rounded-xl focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};
