import React, { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Table, MoreHorizontal } from 'lucide-react';

export default memo(function SheetsNode({ data, selected }: { data: any, selected?: boolean }) {
  return (
    <div
      className={`relative flex w-[300px] h-[200px] flex-col rounded-xl border bg-white shadow-sm transition-all group ${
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
          <Table className="h-3.5 w-3.5" />
        </div>
        <span className="flex-1 text-sm font-medium text-gray-900 truncate">
          {data.label || 'Untitled Spreadsheet'}
        </span>
      </div>

      {/* Grid Preview */}
      <div className="flex-1 bg-white overflow-hidden flex flex-col rounded-b-xl">
        {/* Header Row */}
        <div className="flex border-b border-gray-100 bg-gray-50">
          <div className="w-8 border-r border-gray-100 bg-gray-50"></div>
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex-1 border-r border-gray-100 h-6 flex items-center justify-center text-[10px] text-gray-500 font-medium">
              {String.fromCharCode(65 + i)}
            </div>
          ))}
        </div>
        
        {/* Rows */}
        {[...Array(6)].map((_, r) => (
          <div key={r} className="flex border-b border-gray-100 h-6">
            <div className="w-8 border-r border-gray-100 bg-gray-50 flex items-center justify-center text-[10px] text-gray-500 font-medium">
              {r + 1}
            </div>
            {[...Array(4)].map((_, c) => (
              <div key={c} className="flex-1 border-r border-gray-100"></div>
            ))}
          </div>
        ))}
      </div>

      {/* Hover Actions */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600">
          <MoreHorizontal size={16} />
        </button>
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
