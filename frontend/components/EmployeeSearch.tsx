'use client';

import React, { useState, useEffect } from 'react';
import { Search, X, Filter } from 'lucide-react';
import Input from './ui/Input';
import Button from './ui/Button';

export interface EmployeeSearchProps {
  onSearchChange: (searchTerm: string) => void;
  initialValue?: string;
}

export const EmployeeSearch: React.FC<EmployeeSearchProps> = ({ onSearchChange, initialValue = '' }) => {
  const [searchTerm, setSearchTerm] = useState(initialValue);

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      onSearchChange(searchTerm);
    }, 300);

    return () => clearTimeout(handler);
  }, [searchTerm, onSearchChange]);

  const handleClear = () => {
    setSearchTerm('');
    onSearchChange('');
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-5 mb-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:max-w-md">
          <Input
            placeholder="Search by name, email, department, ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            leftIcon={<Search className="w-4 h-4 text-blue-600" />}
            rightIcon={
              searchTerm ? (
                <button
                  type="button"
                  onClick={handleClear}
                  className="p-1 text-gray-400 hover:text-gray-600 rounded-full transition"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : null
            }
            className="pr-10 bg-gray-50/50 focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gray-50 border border-gray-200 text-gray-600 text-xs font-medium">
            <Filter className="w-3.5 h-3.5 text-blue-600" />
            <span>Real-time filtering enabled</span>
          </div>
          {searchTerm && (
            <Button variant="ghost" size="sm" onClick={handleClear}>
              Reset Filter
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployeeSearch;
