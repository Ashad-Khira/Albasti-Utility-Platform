import React from 'react';
import * as Icons from 'lucide-react';

interface DynamicIconProps {
  name: string;
  className?: string;
  size?: number;
}

export const DynamicIcon: React.FC<DynamicIconProps> = ({ name, className = "w-5 h-5", size }) => {
  // Convert icon name string to Lucide component
  // Handle PascalCase vs kebab-case or general names
  const formattedName = name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');

  const IconComponent = (Icons as unknown as Record<string, React.FC<{ className?: string; size?: number }>>)[formattedName] || Icons.Wrench;

  return <IconComponent className={className} size={size} />;
};
