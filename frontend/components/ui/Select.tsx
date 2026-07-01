'use client';

import React, { forwardRef, SelectHTMLAttributes, useState, useRef, useEffect, useImperativeHandle } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ChevronDown, AlertCircle, Check } from 'lucide-react';

export interface SelectOption {
  label: string;
  value: string | number;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  error?: string;
  helperText?: string;
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, error, helperText, placeholder = 'Select an option', className, id, required, disabled, value, defaultValue, onChange, onBlur, name, ...props }, ref) => {
    const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
    const [isOpen, setIsOpen] = useState(false);
    const [selectedVal, setSelectedVal] = useState<string | number>(value ?? defaultValue ?? '');
    const containerRef = useRef<HTMLDivElement>(null);
    const nativeSelectRef = useRef<HTMLSelectElement | null>(null);

    // Merge external ref from React Hook Form with our internal ref
    useImperativeHandle(ref, () => nativeSelectRef.current as HTMLSelectElement);

    // Sync state with prop value or programmatic DOM changes (like React Hook Form reset())
    useEffect(() => {
      if (value !== undefined && value !== selectedVal) {
        setSelectedVal(value);
      } else if (nativeSelectRef.current && nativeSelectRef.current.value !== String(selectedVal)) {
        setSelectedVal(nativeSelectRef.current.value);
      }
    });

    // Close menu when clicking outside
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          setIsOpen(false);
        }
      };

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          setIsOpen(false);
        }
      };

      if (isOpen) {
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
      }
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        document.removeEventListener('keydown', handleKeyDown);
      };
    }, [isOpen]);

    const handleOptionSelect = (optValue: string | number) => {
      if (disabled) return;
      setSelectedVal(optValue);
      setIsOpen(false);

      // Programmatically trigger native onChange and onBlur for React Hook Form
      if (nativeSelectRef.current) {
        const setter = Object.getOwnPropertyDescriptor(
          window.HTMLSelectElement.prototype,
          'value'
        )?.set;
        setter?.call(nativeSelectRef.current, String(optValue));
        nativeSelectRef.current.dispatchEvent(new Event('change', { bubbles: true }));
        nativeSelectRef.current.dispatchEvent(new Event('blur', { bubbles: true }));
      }

      if (onChange) {
        onChange({
          target: { name, value: optValue },
        } as any);
      }
    };

    const selectedOption = options.find((opt) => String(opt.value) === String(selectedVal));

    return (
      <div className="w-full flex flex-col gap-1.5 relative" ref={containerRef}>
        {label && (
          <label
            htmlFor={selectId}
            className="text-xs font-semibold text-gray-700 uppercase tracking-wider flex items-center gap-1 select-none"
          >
            {label}
            {required && <span className="text-red-500">*</span>}
          </label>
        )}

        {/* Hidden Native Select for Form Submissions and Accessibility */}
        <select
          ref={nativeSelectRef}
          id={selectId}
          name={name}
          disabled={disabled}
          required={required}
          value={selectedVal}
          onChange={(e) => {
            setSelectedVal(e.target.value);
            if (onChange) onChange(e);
          }}
          onBlur={onBlur}
          className="sr-only"
          tabIndex={-1}
          {...props}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Custom Visual Dropdown Trigger Button */}
        <button
          type="button"
          disabled={disabled}
          onClick={() => !disabled && setIsOpen((prev) => !prev)}
          className={twMerge(
            clsx(
              'w-full flex items-center justify-between rounded-xl bg-white text-left px-3.5 py-2.5 shadow-sm transition-all duration-200 border text-sm select-none focus:outline-none',
              disabled
                ? 'bg-gray-50 text-gray-400 cursor-not-allowed border-gray-200'
                : isOpen
                ? 'border-blue-600 ring-4 ring-blue-500/15 shadow-md bg-white'
                : error
                ? 'border-red-500 ring-4 ring-red-500/15 text-red-900 bg-red-50/10'
                : 'border-gray-300 hover:border-blue-400 hover:shadow hover:bg-gray-50/50 text-gray-900',
              className
            )
          )}
        >
          <span className={clsx('truncate font-medium', !selectedOption && 'text-gray-400 font-normal')}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <div className="flex items-center gap-1.5 flex-shrink-0 text-gray-400 ml-2">
            {error ? (
              <AlertCircle className="w-4 h-4 text-red-500" />
            ) : (
              <ChevronDown
                className={clsx(
                  'w-4 h-4 transition-transform duration-200',
                  isOpen && 'transform rotate-180 text-blue-600 font-bold'
                )}
              />
            )}
          </div>
        </button>

        {/* Custom Glassmorphic Popover Menu */}
        {isOpen && !disabled && (
          <div className="absolute top-full left-0 right-0 mt-1.5 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-100 p-1.5 z-50 max-h-60 overflow-y-auto animate-in fade-in zoom-in-95 duration-150 divide-y divide-gray-50">
            {options.map((opt) => {
              const isSelected = String(opt.value) === String(selectedVal);
              return (
                <div
                  key={opt.value}
                  onClick={() => handleOptionSelect(opt.value)}
                  className={clsx(
                    'flex items-center justify-between px-3.5 py-2.5 text-sm font-medium rounded-xl cursor-pointer transition-all duration-150 mb-0.5 last:mb-0 select-none group',
                    isSelected
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold shadow-md shadow-blue-500/20'
                      : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600 hover:translate-x-0.5'
                  )}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && <Check className="w-4 h-4 text-white flex-shrink-0 ml-2 animate-in zoom-in duration-200" />}
                </div>
              );
            })}
          </div>
        )}

        {/* Helper Text / Error Message */}
        {error ? (
          <p className="text-xs font-medium text-red-600 flex items-center gap-1 mt-0.5">
            <span>{error}</span>
          </p>
        ) : helperText ? (
          <p className="text-xs text-gray-500 mt-0.5">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Select.displayName = 'Select';

export default Select;
