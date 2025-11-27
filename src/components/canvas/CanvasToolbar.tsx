"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Plus, 
  MousePointer2, 
  Hand, 
  Undo2, 
  Redo2, 
  Upload, 
  Sparkles, 
  Type, 
  Image as ImageIcon, 
  FileText, 
  Table 
} from "lucide-react";
import { useRef } from "react";

export type NodeType = 'input' | 'image-gen' | 'text-gen' | 'document' | 'sheet';

interface CanvasToolbarProps {
  activeTool: 'select' | 'hand';
  onToolChange: (tool: 'select' | 'hand') => void;
  onUpload: (file: File) => void;
  onAddNode: (type: NodeType) => void;
}

export function CanvasToolbar({ activeTool, onToolChange, onUpload, onAddNode }: CanvasToolbarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUpload(file);
    }
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="absolute left-4 top-1/2 flex -translate-y-1/2 flex-col items-center gap-2 rounded-2xl border border-gray-200 bg-white p-2 shadow-sm">
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept="image/*"
        onChange={handleFileChange}
      />

      {/* Plus Menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-gray-100">
            <Plus className="h-5 w-5 text-gray-600" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="right" align="start" className="w-56 ml-2">
          <DropdownMenuGroup>
            <DropdownMenuLabel className="text-xs font-normal text-gray-500">General</DropdownMenuLabel>
            <DropdownMenuItem onClick={handleUploadClick}>
              <Upload className="mr-2 h-4 w-4" />
              <span>Upload</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Sparkles className="mr-2 h-4 w-4" />
              <span>Ask AI</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel className="text-xs font-normal text-gray-500">Nodes</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => onAddNode('input')}>
              <Type className="mr-2 h-4 w-4" />
              <span>Input Node</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onAddNode('image-gen')}>
              <ImageIcon className="mr-2 h-4 w-4" />
              <span>Image Generator</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onAddNode('text-gen')}>
              <Type className="mr-2 h-4 w-4" />
              <span>Blueprint</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onAddNode('document')}>
              <FileText className="mr-2 h-4 w-4" />
              <span>Document Node</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onAddNode('sheet')}>
              <Table className="mr-2 h-4 w-4" />
              <span>Sheet Node</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <Separator className="w-8" />

      {/* Tools */}
      <Button 
        variant="ghost" 
        size="icon" 
        className={`h-10 w-10 rounded-xl transition-colors ${
          activeTool === 'select' 
            ? 'bg-blue-600 text-white hover:bg-blue-700 hover:text-white' 
            : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
        }`}
        onClick={() => onToolChange('select')}
      >
        <MousePointer2 className="h-5 w-5" />
      </Button>
      
      <Button 
        variant="ghost" 
        size="icon" 
        className={`h-10 w-10 rounded-xl transition-colors ${
          activeTool === 'hand' 
            ? 'bg-blue-600 text-white hover:bg-blue-700 hover:text-white' 
            : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
        }`}
        onClick={() => onToolChange('hand')}
      >
        <Hand className="h-5 w-5" />
      </Button>

      <Separator className="w-8" />

      {/* History */}
      <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-gray-400" disabled>
        <Undo2 className="h-5 w-5" />
      </Button>
      
      <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-gray-400" disabled>
        <Redo2 className="h-5 w-5" />
      </Button>

      <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-gray-500 hover:bg-gray-100 hover:text-gray-900">
        <Sparkles className="h-5 w-5" />
      </Button>
    </div>
  );
}
