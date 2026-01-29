import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    const baseClasses = 'block w-full rounded-md border border-border px-3 py-2 text-text-primary shadow-sm placeholder:text-text-secondary focus:border-primary focus:ring-primary sm:text-sm';
    const errorClasses = error ? 'border-error focus:ring-error focus:border-error' : '';
    const classes = `${baseClasses} ${errorClasses} ${className}`;

    return (
      <div>
        {label && (
          <label className="block text-sm font-medium text-text-primary mb-1">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={classes}
          {...props}
        />
        {error && <p className="mt-1 text-sm text-error">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';