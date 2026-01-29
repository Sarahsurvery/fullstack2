import React from 'react';
import { Button } from '../ui/button';

interface ErrorStateProps {
  title: string;
  description: string;
  onRetry?: () => void;
  showRetry?: boolean;
}

export const ErrorState = ({ 
  title, 
  description, 
  onRetry, 
  showRetry = true 
}: ErrorStateProps) => {
  return (
    <div className="text-center py-12">
      <h3 className="mt-2 text-lg font-medium text-error">{title}</h3>
      <p className="mt-1 text-text-secondary">{description}</p>
      {showRetry && onRetry && (
        <div className="mt-6">
          <Button variant="secondary" onClick={onRetry}>
            Try Again
          </Button>
        </div>
      )}
    </div>
  );
};