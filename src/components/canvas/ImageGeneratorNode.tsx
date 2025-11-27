import React, { memo } from 'react';
import { Handle, Position, NodeResizer } from '@xyflow/react';
import { Image as ImageIcon, Sparkles } from 'lucide-react';

export default memo(function ImageGeneratorNode({ data, selected }: { data: any, selected?: boolean }) {
  return (
    <>
      <NodeResizer 
        minWidth={200} 
        minHeight={200} 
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
        {/* Input Handles */}
        <div className="absolute -left-1.5 top-10 flex flex-col gap-8 z-10">
          <div className="relative group/handle">
            <Handle 
              type="target" 
              position={Position.Left} 
              id="text-input" 
              className="!bg-gray-400 !w-3 !h-3 !border-2 !border-white !static" 
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[10px] text-gray-400 whitespace-nowrap opacity-0 group-hover/handle:opacity-100 transition-opacity bg-white px-1 py-0.5 rounded shadow-sm border border-gray-100 pointer-events-none">Text</span>
          </div>
          <div className="relative group/handle">
            <Handle 
              type="target" 
              position={Position.Left} 
              id="image-input" 
              className="!bg-gray-400 !w-3 !h-3 !border-2 !border-white !static" 
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[10px] text-gray-400 whitespace-nowrap opacity-0 group-hover/handle:opacity-100 transition-opacity bg-white px-1 py-0.5 rounded shadow-sm border border-gray-100 pointer-events-none">Image</span>
          </div>
        </div>

        {/* Header */}
        <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50/50 p-3 rounded-t-xl">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-white border border-gray-200 shadow-sm text-indigo-600">
            <Sparkles className="h-3.5 w-3.5" />
          </div>
          <span className="flex-1 text-sm font-medium text-gray-900 truncate">
            Image Generator
          </span>
        </div>

        {/* Body */}
        <div className="flex-1 p-1 bg-gray-50/50 flex items-center justify-center min-h-[150px] overflow-hidden rounded-b-xl">
          {data.src ? (
            <img src={data.src} alt="Generated" className="w-full h-full object-cover" />
          ) : (
            <div className="flex flex-col items-center gap-2 text-gray-400">
              <ImageIcon size={24} />
              <span className="text-xs">Generated image will appear here</span>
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
    </>
  );
});
