import React from 'react';
import { Card, CardContent } from '../ui/card';

interface AuthCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export const AuthCard = ({ title, subtitle, children, footer }: AuthCardProps) => {
  return (
    <Card className="w-full max-w-md mx-auto mt-10">
      <CardContent className="pt-6">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-text-primary">{title}</h1>
          {subtitle && <p className="text-text-secondary mt-2">{subtitle}</p>}
        </div>
        
        <div className="space-y-4">
          {children}
        </div>
        
        {footer && (
          <div className="mt-6 text-center text-sm text-text-secondary">
            {footer}
          </div>
        )}
      </CardContent>
    </Card>
  );
};