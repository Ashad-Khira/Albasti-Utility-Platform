import React, { useState } from 'react';
import { Bot, Sparkles, FileText, Code2, Eye } from 'lucide-react';

// --- Token Estimator ---
export const TokenEstimatorComponent: React.FC = () => {
  const [text, setText] = useState(
    'You are a senior software architect. Please review the following TypeScript code for performance bottlenecks, security vulnerabilities, and optimal design patterns.'
  );

  const characters = text.length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  // Rule of thumb for LLM tokenization (~4 chars per token or ~0.75 words per token)
  const estimatedTokens = Math.ceil(characters / 4);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl text-center">
          <span className="text-2xl font-extrabold text-primary font-mono">{estimatedTokens.toLocaleString()}</span>
          <span className="block text-[10px] uppercase font-mono text-muted-foreground mt-1">Est. LLM Tokens</span>
        </div>
        <div className="p-4 bg-muted/30 border border-border rounded-xl text-center">
          <span className="text-2xl font-extrabold text-foreground font-mono">{words.toLocaleString()}</span>
          <span className="block text-[10px] uppercase font-mono text-muted-foreground mt-1">Words</span>
        </div>
        <div className="p-4 bg-muted/30 border border-border rounded-xl text-center">
          <span className="text-2xl font-extrabold text-foreground font-mono">{characters.toLocaleString()}</span>
          <span className="block text-[10px] uppercase font-mono text-muted-foreground mt-1">Characters</span>
        </div>
      </div>

      <div>
        <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Prompt / Text Input</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste prompt or text here..."
          className="w-full h-64 p-3 font-mono text-xs bg-card border border-border rounded-xl focus:outline-none"
        />
      </div>
    </div>
  );
};

// --- Prompt Generator & Formatter ---
export const PromptGeneratorComponent: React.FC = () => {
  const [role, setRole] = useState('Senior Full-Stack Engineer');
  const [task, setTask] = useState('Build a clean, accessible React component with Tailwind CSS');
  const [context, setContext] = useState('Targeting modern web browsers, requiring light and dark mode support');
  const [format, setFormat] = useState('Production-grade TypeScript code snippet with brief inline comments');
  const [generatedPrompt, setGeneratedPrompt] = useState('');

  const handleGenerate = () => {
    const prompt = `### Persona / Role
You are an expert ${role}.

### Objective / Task
${task}

### Background & Context
${context}

### Constraints & Output Requirements
- Output format: ${format}
- Ensure zero unnecessary dependencies and strict type safety.
- Follow modern software engineering best practices.`;

    setGeneratedPrompt(prompt);
  };

  React.useEffect(() => {
    handleGenerate();
  }, [role, task, context, format]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <div>
            <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Role / Persona</label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full p-2.5 font-mono text-xs bg-card border border-border rounded-xl focus:outline-none"
            />
          </div>
          <div>
            <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Task / Objective</label>
            <input
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              className="w-full p-2.5 font-mono text-xs bg-card border border-border rounded-xl focus:outline-none"
            />
          </div>
          <div>
            <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Context & Constraints</label>
            <textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              className="w-full h-20 p-2.5 font-mono text-xs bg-card border border-border rounded-xl focus:outline-none"
            />
          </div>
          <div>
            <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">Desired Output Format</label>
            <input
              type="text"
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              className="w-full p-2.5 font-mono text-xs bg-card border border-border rounded-xl focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block mb-1 text-xs font-semibold text-purple-500 uppercase font-mono">Generated Master Prompt</label>
          <textarea
            readOnly
            value={generatedPrompt}
            className="w-full h-80 p-3 font-mono text-xs bg-muted/20 border border-border rounded-xl focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

// --- Markdown Preview & Converter ---
export const MarkdownToolsComponent: React.FC<{ mode: 'preview' | 'md-to-html' | 'html-to-md' }> = ({ mode }) => {
  const [input, setInput] = useState(
    mode === 'html-to-md'
      ? '<h1>Title</h1><p>Welcome to <strong>Albasti Utility Platform</strong>!</p>'
      : '# Albasti Utility Platform\n\nFast, modern, and free utility tools for developers.\n\n- **100% Client-Side**\n- **Dark/Light Mode**\n- **Zero Latency**'
  );

  const [output, setOutput] = useState('');

  React.useEffect(() => {
    if (mode === 'preview' || mode === 'md-to-html') {
      // Basic markdown to html renderer for safety and speed
      let html = input
        .replace(/^### (.*$)/gim, '<h3 class="text-base font-bold my-2">$1</h3>')
        .replace(/^## (.*$)/gim, '<h2 class="text-lg font-bold my-2">$1</h2>')
        .replace(/^# (.*$)/gim, '<h1 class="text-xl font-bold my-3">$1</h1>')
        .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
        .replace(/\*(.*)\*/gim, '<em>$1</em>')
        .replace(/^\- (.*$)/gim, '<li class="ml-4 list-disc">$1</li>')
        .replace(/\n$/gim, '<br />');
      setOutput(html);
    } else {
      // Simple HTML to MD converter
      let md = input
        .replace(/<h1>(.*?)<\/h1>/gim, '# $1\n\n')
        .replace(/<h2>(.*?)<\/h2>/gim, '## $1\n\n')
        .replace(/<h3>(.*?)<\/h3>/gim, '### $1\n\n')
        .replace(/<strong>(.*?)<\/strong>/gim, '**$1**')
        .replace(/<b>(.*?)<\/b>/gim, '**$1**')
        .replace(/<em>(.*?)<\/em>/gim, '*$1*')
        .replace(/<i>(.*?)<\/i>/gim, '*$1*')
        .replace(/<p>(.*?)<\/p>/gim, '$1\n\n');
      setOutput(md.trim());
    }
  }, [input, mode]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">
            {mode === 'html-to-md' ? 'Input HTML' : 'Input Markdown'}
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-80 p-3 font-mono text-xs bg-card border border-border rounded-xl focus:outline-none"
          />
        </div>
        <div>
          <label className="block mb-1 text-xs font-semibold text-muted-foreground uppercase font-mono">
            {mode === 'preview' ? 'Live Preview' : mode === 'md-to-html' ? 'Converted HTML' : 'Converted Markdown'}
          </label>
          {mode === 'preview' ? (
            <div
              className="w-full h-80 p-4 font-sans text-xs bg-muted/20 border border-border rounded-xl overflow-y-auto prose dark:prose-invert"
              dangerouslySetInnerHTML={{ __html: output }}
            />
          ) : (
            <textarea
              readOnly
              value={output}
              className="w-full h-80 p-3 font-mono text-xs bg-muted/20 border border-border rounded-xl focus:outline-none"
            />
          )}
        </div>
      </div>
    </div>
  );
};
