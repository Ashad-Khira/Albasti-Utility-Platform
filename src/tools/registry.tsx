import React from 'react';
import { ToolMetadata, ToolCategory, ToolModule } from '@/types/tool';

// Component imports
import { JsonFormatterComponent, CsvJsonConverterComponent } from './developer/JsonTools';
import { Base64UrlToolComponent, JwtDecoderComponent } from './developer/Base64UrlTools';
import { UuidGeneratorComponent, PasswordGeneratorComponent, HashGeneratorComponent, CronGeneratorComponent } from './developer/Generators';
import { CaseConverterComponent, WordCounterComponent, TextDiffCheckerComponent } from './developer/TextUtilities';
import { CodeFormatterComponent } from './developer/CodeFormatters';
import { UnixTimestampConverterComponent, ColorConverterComponent, RegexTesterComponent } from './developer/DevConverters';

import { GstCalculatorComponent, EmiCalculatorComponent, CompoundInterestCalculatorComponent, CurrencyConverterComponent } from './finance/FinanceCalculators';
import { TokenEstimatorComponent, PromptGeneratorComponent, MarkdownToolsComponent } from './ai/AiTools';

// Master Tool Definitions Array
export const TOOLS_REGISTRY: (ToolMetadata & { component: React.ComponentType })[] = [
  // --- DEVELOPER TOOLS ---
  {
    id: 'json-formatter',
    slug: 'json-formatter',
    title: 'JSON Formatter & Validator',
    category: 'developer',
    description: 'Format, beautify, validate, and minify JSON data with custom indentation spacing and syntax checking.',
    keywords: ['json formatter', 'json beautifier', 'json validator', 'json minifier', 'format json'],
    icon: 'FileJson',
    isTrending: true,
    component: JsonFormatterComponent,
    examples: [
      { title: 'Sample API Response', input: '{"status":200,"data":{"users":[{"id":1,"name":"Alice"},{"id":2,"name":"Bob"}]}}' }
    ],
    faqs: [
      { question: 'Is my JSON data kept private?', answer: 'Yes, 100% of formatting and validation happens locally in your browser. No data is sent to external servers.' }
    ]
  },
  {
    id: 'jwt-decoder',
    slug: 'jwt-decoder',
    title: 'JWT Decoder',
    category: 'developer',
    description: 'Decode JSON Web Tokens (JWT) to inspect Header, Payload, and Expiration dates instantly.',
    keywords: ['jwt decoder', 'decode jwt', 'jwt token parser', 'auth token'],
    icon: 'KeyRound',
    isTrending: true,
    component: JwtDecoderComponent,
    faqs: [
      { question: 'Does JWT decoding verify token signatures?', answer: 'This tool decodes and parses the payload and header without sending your secret key over the wire.' }
    ]
  },
  {
    id: 'base64-encode',
    slug: 'base64-encode',
    title: 'Base64 Encoder',
    category: 'developer',
    description: 'Encode string data into Base64 format securely.',
    keywords: ['base64 encode', 'btoa', 'encode string base64'],
    icon: 'Binary',
    component: () => <Base64UrlToolComponent type="base64-encode" />
  },
  {
    id: 'base64-decode',
    slug: 'base64-decode',
    title: 'Base64 Decoder',
    category: 'developer',
    description: 'Decode Base64 string back into readable text.',
    keywords: ['base64 decode', 'atob', 'decode base64'],
    icon: 'Binary',
    component: () => <Base64UrlToolComponent type="base64-decode" />
  },
  {
    id: 'url-encoder',
    slug: 'url-encoder',
    title: 'URL Encoder',
    category: 'developer',
    description: 'Encode special characters in URLs to percent-encoded format.',
    keywords: ['url encoder', 'percent encoding', 'encode uri component'],
    icon: 'Link',
    component: () => <Base64UrlToolComponent type="url-encode" />
  },
  {
    id: 'url-decoder',
    slug: 'url-decoder',
    title: 'URL Decoder',
    category: 'developer',
    description: 'Decode percent-encoded URL strings back into readable text.',
    keywords: ['url decoder', 'percent decoding', 'decode uri component'],
    icon: 'Unlink',
    component: () => <Base64UrlToolComponent type="url-decode" />
  },
  {
    id: 'uuid-generator',
    slug: 'uuid-generator',
    title: 'UUID Generator (v4)',
    category: 'developer',
    description: 'Generate bulk universally unique identifiers (UUID v4) for databases and APIs.',
    keywords: ['uuid generator', 'guid generator', 'random uuid v4'],
    icon: 'Fingerprint',
    isTrending: true,
    component: UuidGeneratorComponent
  },
  {
    id: 'password-generator',
    slug: 'password-generator',
    title: 'Strong Password Generator',
    category: 'developer',
    description: 'Generate high-entropy cryptographically secure random passwords.',
    keywords: ['password generator', 'random password', 'secure password'],
    icon: 'ShieldCheck',
    isTrending: true,
    component: PasswordGeneratorComponent
  },
  {
    id: 'hash-generator',
    slug: 'hash-generator',
    title: 'Hash Generator (MD5 / SHA-256)',
    category: 'developer',
    description: 'Compute MD5, SHA-1, and SHA-256 cryptographic hashes from text input.',
    keywords: ['hash generator', 'md5 hash', 'sha256 hash', 'sha1 hash'],
    icon: 'Hash',
    component: HashGeneratorComponent
  },
  {
    id: 'cron-expression-generator',
    slug: 'cron-expression-generator',
    title: 'Cron Expression Generator & Explainer',
    category: 'developer',
    description: 'Generate cron schedule strings and convert them into plain human-readable descriptions.',
    keywords: ['cron generator', 'cron builder', 'crontab explainer', 'cron expression'],
    icon: 'Clock',
    component: CronGeneratorComponent
  },
  {
    id: 'unix-timestamp-converter',
    slug: 'unix-timestamp-converter',
    title: 'Unix Timestamp Converter',
    category: 'developer',
    description: 'Convert Unix epoch timestamps to ISO 8601, UTC, and local date formats.',
    keywords: ['unix timestamp', 'epoch converter', 'timestamp to date'],
    icon: 'CalendarClock',
    component: UnixTimestampConverterComponent
  },
  {
    id: 'color-converter',
    slug: 'color-converter',
    title: 'Color Converter (HEX, RGB, HSL)',
    category: 'developer',
    description: 'Convert color values instantly between HEX, RGB, and HSL formats.',
    keywords: ['color converter', 'hex to rgb', 'rgb to hsl', 'color picker'],
    icon: 'Palette',
    component: ColorConverterComponent
  },
  {
    id: 'regex-tester',
    slug: 'regex-tester',
    title: 'Regex Tester & Matcher',
    category: 'developer',
    description: 'Test regular expressions against target text strings in real time.',
    keywords: ['regex tester', 'regular expression matcher', 'regex debugger'],
    icon: 'Regex',
    component: RegexTesterComponent
  },
  {
    id: 'case-converter',
    slug: 'case-converter',
    title: 'String Case Converter',
    category: 'developer',
    description: 'Convert string cases between camelCase, snake_case, kebab-case, PascalCase, UPPERCASE, and lowercase.',
    keywords: ['case converter', 'camelcase', 'snake case', 'kebab case'],
    icon: 'Type',
    component: CaseConverterComponent
  },
  {
    id: 'word-counter',
    slug: 'word-counter',
    title: 'Word & Character Counter',
    category: 'developer',
    description: 'Count words, characters, sentences, lines, and estimate reading time.',
    keywords: ['word counter', 'character counter', 'reading time calculator'],
    icon: 'Baseline',
    component: WordCounterComponent
  },
  {
    id: 'text-diff-checker',
    slug: 'text-diff-checker',
    title: 'Text Diff Checker',
    category: 'developer',
    description: 'Compare two text snippets side-by-side to highlight additions, deletions, and line changes.',
    keywords: ['diff checker', 'text compare', 'file diff', 'code diff'],
    icon: 'GitCompare',
    component: TextDiffCheckerComponent
  },
  {
    id: 'csv-to-json',
    slug: 'csv-to-json',
    title: 'CSV to JSON Converter',
    category: 'developer',
    description: 'Convert CSV table data into clean JSON object arrays.',
    keywords: ['csv to json', 'convert csv json', 'csv parser'],
    icon: 'FileSpreadsheet',
    component: () => <CsvJsonConverterComponent mode="csv-to-json" />
  },
  {
    id: 'json-to-csv',
    slug: 'json-to-csv',
    title: 'JSON to CSV Converter',
    category: 'developer',
    description: 'Export JSON arrays into downloadable CSV files.',
    keywords: ['json to csv', 'convert json csv', 'export csv'],
    icon: 'FileSpreadsheet',
    component: () => <CsvJsonConverterComponent mode="json-to-csv" />
  },
  {
    id: 'sql-formatter',
    slug: 'sql-formatter',
    title: 'SQL Query Formatter',
    category: 'developer',
    description: 'Beautify and format complex SQL queries with proper indentations and keyword casing.',
    keywords: ['sql formatter', 'format sql', 'sql beautifier'],
    icon: 'Database',
    component: () => <CodeFormatterComponent lang="sql" />
  },
  {
    id: 'yaml-formatter',
    slug: 'yaml-formatter',
    title: 'YAML Formatter & Validator',
    category: 'developer',
    description: 'Validate and format YAML files for Kubernetes, Docker, and CI/CD pipelines.',
    keywords: ['yaml formatter', 'yaml validator', 'yaml beautifier'],
    icon: 'FileCode',
    component: () => <CodeFormatterComponent lang="yaml" />
  },

  // --- FINANCE CALCULATORS ---
  {
    id: 'gst-calculator',
    slug: 'gst-calculator',
    title: 'GST Calculator',
    category: 'finance',
    description: 'Calculate Goods & Services Tax (GST) inclusive and exclusive amounts with customizable rates.',
    keywords: ['gst calculator', 'calculate gst', 'gst inclusive exclusive', 'tax calculator'],
    icon: 'Receipt',
    isTrending: true,
    component: GstCalculatorComponent
  },
  {
    id: 'emi-calculator',
    slug: 'emi-calculator',
    title: 'Loan EMI Calculator',
    category: 'finance',
    description: 'Calculate Monthly Equated Installments (EMI), total interest payable, and total loan cost.',
    keywords: ['emi calculator', 'loan emi', 'home loan calculator', 'car loan emi'],
    icon: 'Calculator',
    isTrending: true,
    component: EmiCalculatorComponent
  },
  {
    id: 'compound-interest-calculator',
    slug: 'compound-interest-calculator',
    title: 'Compound Interest Calculator',
    category: 'finance',
    description: 'Calculate compound growth on investments with annual, semi-annual, quarterly, or monthly frequency.',
    keywords: ['compound interest calculator', 'investment returns', 'compound growth'],
    icon: 'TrendingUp',
    component: CompoundInterestCalculatorComponent
  },
  {
    id: 'currency-converter',
    slug: 'currency-converter',
    title: 'Currency Converter',
    category: 'finance',
    description: 'Convert values between global foreign currencies with live exchange rates.',
    keywords: ['currency converter', 'usd to eur', 'inr to usd', 'forex rates'],
    icon: 'Coins',
    isTrending: true,
    component: CurrencyConverterComponent
  },

  // --- AI UTILITIES ---
  {
    id: 'token-estimator',
    slug: 'token-estimator',
    title: 'AI Token Estimator',
    category: 'ai',
    description: 'Estimate token counts for OpenAI GPT-4, Claude, and Gemini models to optimize prompt costs.',
    keywords: ['token estimator', 'gpt token counter', 'openai tokens', 'llm token count'],
    icon: 'Cpu',
    isTrending: true,
    component: TokenEstimatorComponent
  },
  {
    id: 'prompt-generator',
    slug: 'prompt-generator',
    title: 'AI Master Prompt Generator',
    category: 'ai',
    description: 'Generate high-performing structured system prompts with role, context, objectives, and format bounds.',
    keywords: ['prompt generator', 'chatgpt prompt builder', 'ai prompt engineering'],
    icon: 'Sparkles',
    isTrending: true,
    component: PromptGeneratorComponent
  },
  {
    id: 'markdown-preview',
    slug: 'markdown-preview',
    title: 'Markdown Live Preview & Converter',
    category: 'ai',
    description: 'Live interactive Markdown editor with instant side-by-side HTML preview and conversion.',
    keywords: ['markdown preview', 'markdown to html', 'html to markdown', 'md editor'],
    icon: 'FileText',
    component: () => <MarkdownToolsComponent mode="preview" />
  }
];

// Helper Functions
export const getAllTools = () => TOOLS_REGISTRY;

export const getToolBySlug = (slug: string) => {
  return TOOLS_REGISTRY.find((tool) => tool.slug === slug);
};

export const getToolsByCategory = (category: ToolCategory) => {
  return TOOLS_REGISTRY.filter((tool) => tool.category === category);
};

export const searchTools = (query: string): ToolMetadata[] => {
  const q = query.trim().toLowerCase();
  if (!q) return TOOLS_REGISTRY;

  return TOOLS_REGISTRY.filter((tool) => {
    return (
      tool.title.toLowerCase().includes(q) ||
      tool.description.toLowerCase().includes(q) ||
      tool.category.toLowerCase().includes(q) ||
      tool.keywords.some((k) => k.toLowerCase().includes(q))
    );
  });
};

export const getTrendingTools = () => {
  return TOOLS_REGISTRY.filter((tool) => tool.isTrending);
};

export const getRecentTools = () => {
  return TOOLS_REGISTRY.slice(0, 6);
};

export const getRelatedTools = (category: ToolCategory, currentId: string, limit = 4) => {
  return TOOLS_REGISTRY.filter((tool) => tool.category === category && tool.id !== currentId).slice(0, limit);
};
