import React, { memo } from 'react';
import { Handle, Position, NodeResizer } from '@xyflow/react';
import { Type } from 'lucide-react';

export default memo(function InputNode({ data, selected }: { data: any, selected?: boolean }) {
  return (
    <>
      <NodeResizer 
        minWidth={200} 
        minHeight={100} 
        isVisible={selected}
        lineStyle={{ border: 0 }}
        handleClassName="h-3 w-3 bg-indigo-500 border-2 border-white rounded"
      />
      
      <div
        className={`relative flex h-full w-full flex-col rounded-xl border bg-white shadow-sm transition-all ${
          selected
            ? 'border-indigo-500 shadow-md'
            : 'border-gray-200 hover:border-indigo-300 hover:shadow-md'
        }`}
      >
        <Handle
          type="target"
          position={Position.Left}
          className="!bg-gray-400 !w-3 !h-3 !border-2 !border-white !-left-1.5 !top-3.5"
        />

        <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50/50 p-3 rounded-t-xl">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-white border border-gray-200 shadow-sm text-indigo-600">
            <Type className="h-3.5 w-3.5" />
          </div>
          <span className="flex-1 text-sm font-medium text-gray-900 truncate">Input</span>
        </div>

        <div className="flex-1 p-3">
          <textarea 
            className="h-full w-full resize-none border-none bg-transparent p-0 text-sm text-gray-700 focus:ring-0 focus:outline-none placeholder:text-gray-300" 
            placeholder="Enter your prompt here..."
            defaultValue={data.label}
          />
        </div>

        <Handle
          type="source"
          position={Position.Right}
          className="!bg-indigo-500 !w-3 !h-3 !border-2 !border-white !-right-1.5 !bottom-3.5 !top-auto"
        />
      </div>
    </>
  );
});
