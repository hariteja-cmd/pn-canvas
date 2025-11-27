import { Handle, Position } from '@xyflow/react';
import { LucideIcon } from 'lucide-react';
import { ReactNode } from 'react';

interface BaseNodeProps {
  title: string;
  icon: LucideIcon;
  status?: 'idle' | 'running' | 'error' | 'complete' | 'pending' | 'processing';
  selected?: boolean;
  children: ReactNode;
}

export const BaseNode = ({
  title,
  icon: Icon,
  status,
  selected,
  children,
}: BaseNodeProps) => {
  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'complete':
        return 'bg-green-500';
      case 'processing':
      case 'running':
        return 'bg-blue-500 animate-pulse';
      case 'error':
        return 'bg-red-500';
      case 'pending':
      case 'idle':
      default:
        return 'bg-gray-300';
    }
  };

  return (
    <div
      className={`relative flex min-w-[200px] flex-col rounded-xl border bg-white shadow-sm transition-all ${
        selected
          ? 'border-indigo-500 shadow-md ring-2 ring-indigo-200'
          : 'border-gray-200 hover:border-indigo-300 hover:shadow-md'
      }`}
    >
      {/* Input Handle - Top Left */}
      <Handle
        type="target"
        position={Position.Left}
        className="!bg-gray-400 !w-3 !h-3 !border-2 !border-white !-left-1.5 !top-3.5"
      />

      {/* Header */}
      <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50/50 p-3 rounded-t-xl">
        <div className="flex h-6 w-6 items-center justify-center rounded-md bg-white border border-gray-200 shadow-sm text-indigo-600">
          <Icon className="h-3.5 w-3.5" />
        </div>
        <span className="flex-1 text-sm font-medium text-gray-900 truncate">
          {title}
        </span>
        {status && (
          <div
            className={`h-2 w-2 rounded-full ${getStatusColor(status)}`}
            title={status}
          />
        )}
      </div>

      {/* Body */}
      <div className="p-3">
        {children}
      </div>

      {/* Output Handle - Bottom Right */}
      <Handle
        type="source"
        position={Position.Right}
        className="!bg-indigo-500 !w-3 !h-3 !border-2 !border-white !-right-1.5 !bottom-3.5 !top-auto"
      />
    </div>
  );
};
