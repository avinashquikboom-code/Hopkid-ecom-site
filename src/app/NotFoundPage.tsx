import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { EmptyState } from '@/components/ui/UIPrimitives';
import { paths } from './paths';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Page not found — Hopkid';
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <EmptyState
        icon="search"
        title="We can't find that page"
        subtitle="The link may be old, or the page may have moved."
        actionLabel="Back to Home"
        onAction={() => navigate(paths.home)}
      />
    </div>
  );
};
