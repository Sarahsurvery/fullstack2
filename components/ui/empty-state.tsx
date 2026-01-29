import React from 'react';
import { Button } from '../ui/button';

interface EmptyStateProps {
  title: string;
  description: string;
  actionText?: string;
  onActionClick?: () => void;
  icon?: React.ReactNode;
}

export const EmptyState = ({ 
  title, 
  description, 
  actionText, 
  onActionClick, 
  icon 
}: EmptyStateProps) => {
  return (
    <div className="text-center py-12">
      {icon && <div className="mx-auto h-12 w-12 text-text-secondary">{icon}</div>}
      <h3 className="mt-2 text-lg font-medium text-text-primary">{title}</h3>
      <p className="mt-1 text-text-secondary">{description}</p>
      {actionText && onActionClick && (
        <div className="mt-6">
          <Button onClick={onActionClick}>
            {actionText}
          </Button>
        </div>
      )}
    </div>
  );
};