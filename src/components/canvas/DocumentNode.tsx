import React, { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { FileText, MoreHorizontal } from 'lucide-react';

export interface DocumentNodeData {
  label: string;
  type: 'jd' | 'candidate' | 'shortlist' | 'feedback' | 'offer' | 'generic';
  status: 'pending' | 'processing' | 'complete';
  content?: any;
}

export default memo(function DocumentNode({ data, selected }: { data: DocumentNodeData, selected?: boolean }) {
  return (
    <div
      className={`relative flex w-[210px] h-[297px] flex-col rounded-xl border bg-white shadow-sm transition-all group ${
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
          <FileText className="h-3.5 w-3.5" />
        </div>
        <span className="flex-1 text-sm font-medium text-gray-900 truncate">
          {data.label}
        </span>
        <div className={`h-2 w-2 rounded-full ${
          data.status === 'complete' ? 'bg-green-500' :
          data.status === 'processing' ? 'bg-blue-500 animate-pulse' :
          'bg-gray-300'
        }`} />
      </div>

      {/* Body Preview (Ghost Content) */}
      {/* Body Preview */}
      <div className="flex-1 p-4 space-y-2 bg-white rounded-b-xl overflow-hidden">
        {data.content?.blocks ? (
          <div className="space-y-2">
            {data.content.blocks.slice(0, 4).map((block: any, i: number) => {
              if (block.type === 'header') {
                return (
                  <div key={i} className="font-semibold text-xs text-gray-800 truncate">
                    {block.data.text}
                  </div>
                );
              }
              if (block.type === 'paragraph') {
                return (
                  <div key={i} className="text-[10px] text-gray-500 line-clamp-2 leading-relaxed" 
                       dangerouslySetInnerHTML={{ __html: block.data.text }} 
                  />
                );
              }
              if (block.type === 'list') {
                return (
                  <div key={i} className="space-y-1">
                    {block.data.items.slice(0, 2).map((item: string, j: number) => (
                      <div key={j} className="flex items-center gap-1.5">
                        <div className="w-1 h-1 rounded-full bg-gray-300 shrink-0" />
                        <span className="text-[10px] text-gray-500 truncate" dangerouslySetInnerHTML={{ __html: item }} />
                      </div>
                    ))}
                  </div>
                );
              }
              return null;
            })}
          </div>
        ) : (
          // Ghost Content for empty state
          <>
            <div className="h-2 w-3/4 bg-gray-100 rounded-full" />
            <div className="h-2 w-full bg-gray-100 rounded-full" />
            <div className="h-2 w-5/6 bg-gray-100 rounded-full" />
            <div className="h-2 w-full bg-gray-100 rounded-full" />
            <div className="h-20 w-full bg-gray-50 rounded-md mt-4 border border-dashed border-gray-200" />
            <div className="h-2 w-2/3 bg-gray-100 rounded-full" />
          </>
        )}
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
