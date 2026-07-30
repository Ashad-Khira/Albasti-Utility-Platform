import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getToolBySlug } from '@/tools/registry';
import { ToolShell } from '@/components/tools/ToolShell';
import { SEOHead } from '@/components/seo/SEOHead';
import { AlertTriangle, ArrowLeft } from 'lucide-react';

export const ToolPageWrapper: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const tool = slug ? getToolBySlug(slug) : undefined;

  if (!tool) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-6">
        <SEOHead title="Tool Not Found | Albasti" description="The requested online utility tool could not be found." />
        <div className="p-4 rounded-2xl bg-destructive/10 text-destructive border border-destructive/20 w-fit mx-auto">
          <AlertTriangle className="w-10 h-10" />
        </div>
        <h1 className="text-3xl font-extrabold text-foreground">Tool Not Found</h1>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          We couldn't find a utility matching "/tools/{slug}". It may have been renamed or moved.
        </p>
        <Link
          to="/tools"
          className="inline-flex items-center space-x-2 px-5 py-2.5 bg-primary text-primary-foreground font-semibold text-xs rounded-xl hover:bg-primary/90 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Browse All 60+ Tools</span>
        </Link>
      </div>
    );
  }

  const ToolComponent = tool.component;

  return (
    <ToolShell metadata={tool}>
      <ToolComponent />
    </ToolShell>
  );
};
