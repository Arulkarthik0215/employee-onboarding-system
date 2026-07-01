import React, { forwardRef, InputHTMLAttributes } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { AlertCircle } from 'lucide-react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, leftIcon, rightIcon, className, id, required, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs font-semibold text-gray-700 uppercase tracking-wider flex items-center gap-1"
          >
            {label}
            {required && <span className="text-red-500">*</span>}
          </label>
        )}

        <div className="relative flex items-center">
          {leftIcon && (
            <div className="absolute left-3.5 flex items-center pointer-events-none text-gray-400">
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            className={twMerge(
              clsx(
                'w-full rounded-xl bg-white text-gray-900 text-sm px-3.5 py-2.5 shadow-sm transition border focus:outline-none focus:ring-2 placeholder:text-gray-400 disabled:bg-gray-50 disabled:text-gray-500',
                leftIcon ? 'pl-10' : 'pl-3.5',
                rightIcon || error ? 'pr-10' : 'pr-3.5',
                error
                  ? 'border-red-500 text-red-900 placeholder:text-red-300 focus:ring-red-500 focus:border-red-500'
                  : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500 hover:border-gray-400',
                className
              )
            )}
            {...props}
          />

          {(rightIcon || error) && (
            <div className="absolute right-3.5 flex items-center pointer-events-none">
              {error ? (
                <AlertCircle className="w-4 h-4 text-red-500" />
              ) : (
                <span className="text-gray-400">{rightIcon}</span>
              )}
            </div>
          )}
        </div>

        {error ? (
          <p className="text-xs font-medium text-red-600 flex items-center gap-1 mt-0.5 animate-fadeIn">
            <span>{error}</span>
          </p>
        ) : helperText ? (
          <p className="text-xs text-gray-500 mt-0.5">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
