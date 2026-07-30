import React from 'react';

export type ToolCategory = 'developer' | 'finance' | 'ai';

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ExampleItem {
  title: string;
  input: string;
  output?: string;
}

export interface ToolMetadata {
  id: string;
  slug: string;
  title: string;
  category: ToolCategory;
  description: string;
  keywords: string[];
  icon: string; // Lucide icon name
  isTrending?: boolean;
  isNew?: boolean;
  examples?: ExampleItem[];
  faqs?: FAQItem[];
}

export interface ToolModule {
  metadata: ToolMetadata;
  component: React.ComponentType;
}

export interface ToolCategoryDetails {
  id: ToolCategory;
  title: string;
  description: string;
  iconName: string;
}
