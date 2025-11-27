import React, { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { FileText, Sparkles } from 'lucide-react';

export default memo(function BlueprintNode({ data, selected }: { data: any, selected?: boolean }) {
  return (
    <div
      className={`relative flex min-w-[300px] flex-col rounded-xl border bg-white shadow-sm transition-all ${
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
          <Sparkles className="h-3.5 w-3.5" />
        </div>
        <span className="flex-1 text-sm font-medium text-gray-900 truncate">
          Blueprint
        </span>
      </div>

      {/* Body */}
      <div className="p-4 bg-gray-50/50 min-h-[100px] rounded-b-xl">
        {data.blueprint ? (
          <div className="text-xs text-gray-600 font-mono space-y-1">
            {data.blueprint.split('\n').map((line: string, i: number) => (
              <div key={i}>{line}</div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 text-gray-400 py-4">
            <FileText size={24} />
            <span className="text-xs">Generated text outline will appear here</span>
          </div>
        )}
      </div>

      {/* Output Handle - Bottom Right */}
      <Handle
        type="source"
        position={Position.Right}
        className="!bg-indigo-500 !w-3 !h-3 !border-2 !border-white !-right-1.5 !bottom-3.5 !top-auto"
      />
    </div>
  );
});
