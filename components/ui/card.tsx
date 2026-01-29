import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const Card = ({ children, className = '', ...props }: CardProps) => {
  const classes = `rounded-lg border border-border bg-background shadow-sm p-6 ${className}`;
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '' }: CardProps) => {
  const classes = `mb-4 ${className}`;
  
  return (
    <div className={classes}>
      {children}
    </div>
  );
};

export const CardTitle = ({ children, className = '' }: CardProps) => {
  const classes = `text-xl font-semibold text-text-primary ${className}`;
  
  return (
    <h3 className={classes}>
      {children}
    </h3>
  );
};

export const CardContent = ({ children, className = '' }: CardProps) => {
  const classes = `space-y-4 ${className}`;
  
  return (
    <div className={classes}>
      {children}
    </div>
  );
};

export const CardFooter = ({ children, className = '' }: CardProps) => {
  const classes = `mt-4 ${className}`;
  
  return (
    <div className={classes}>
      {children}
    </div>
  );
};