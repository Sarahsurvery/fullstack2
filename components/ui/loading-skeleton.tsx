import React from 'react';

interface LoadingSkeletonProps {
  type?: 'card' | 'text' | 'avatar' | 'button';
  className?: string;
}

export const LoadingSkeleton = ({ 
  type = 'card', 
  className = '' 
}: LoadingSkeletonProps) => {
  const baseClasses = 'animate-pulse bg-border';
  
  const typeClasses = {
    card: 'rounded-lg p-4 space-y-4',
    text: 'h-4 rounded-md',
    avatar: 'rounded-full w-10 h-10',
    button: 'h-10 rounded-md px-4',
  };

  const classes = `${baseClasses} ${typeClasses[type]} ${className}`;
  
  return <div className={classes} />;
};