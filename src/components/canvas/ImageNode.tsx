import { NodeResizer, Handle, Position } from '@xyflow/react';
import { memo } from 'react';
import { Image as ImageIcon } from 'lucide-react';

export type ImageNodeData = {
  src: string;
  label?: string;
};

const ImageNode = ({ data, selected }: { data: ImageNodeData, selected?: boolean }) => {
  return (
    <>
      <NodeResizer 
        minWidth={100} 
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
        {/* Input Handle - Top Left */}
        <Handle
          type="target"
          position={Position.Left}
          className="!bg-gray-400 !w-3 !h-3 !border-2 !border-white !-left-1.5 !top-3.5"
        />

        {/* Header */}
        <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50/50 p-3 rounded-t-xl">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-white border border-gray-200 shadow-sm text-indigo-600">
            <ImageIcon className="h-3.5 w-3.5" />
          </div>
          <span className="flex-1 text-sm font-medium text-gray-900 truncate">
            {data.label || 'Image'}
          </span>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-hidden rounded-b-xl bg-gray-50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={data.src} 
            alt={data.label || 'Uploaded image'} 
            className="h-full w-full object-cover"
          />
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
};

export default memo(ImageNode);
