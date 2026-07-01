import React from 'react';
import { Users, PlusCircle } from 'lucide-react';
import Button from './Button';

export interface EmptyStateProps {
  title?: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No Employees Found',
  description = 'Get started by adding your very first employee onboarding record using the form above.',
  actionText = 'Add New Employee',
  onAction,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center flex flex-col items-center justify-center my-6">
      <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-4 shadow-inner">
        <Users className="w-8 h-8" />
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-500 max-w-md mb-6 leading-relaxed">{description}</p>
      {onAction && (
        <Button variant="primary" onClick={onAction} leftIcon={<PlusCircle className="w-4 h-4" />}>
          {actionText}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
