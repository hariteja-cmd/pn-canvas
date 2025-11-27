"use client";

import React, { useState, useEffect } from 'react';
import { 
  X, Share2, Download, Sparkles, 
  Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, List, ListOrdered 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import DocumentEditor from './DocumentEditor';

interface DocumentPanelProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  onTitleChange?: (title: string) => void;
  initialContent?: any;
  onSave?: (data: any) => void;
}

export function DocumentPanel({ 
  isOpen, 
  onClose, 
  title: initialTitle, 
  onTitleChange,
  initialContent,
  onSave 
}: DocumentPanelProps) {
  const [title, setTitle] = useState(initialTitle);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    setTitle(initialTitle);
  }, [initialTitle]);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    onTitleChange?.(newTitle);
  };

  if (!isVisible) return null;

  return (
    <div 
      className={`fixed inset-y-0 right-0 z-50 w-[60%] bg-white shadow-2xl transition-transform duration-300 ease-in-out flex flex-col ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-100">
        <div className="flex items-center gap-3 flex-1">
          <Button variant="ghost" size="icon" onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </Button>
          <Separator orientation="vertical" className="h-6" />
          <Input 
            value={title} 
            onChange={handleTitleChange}
            className="border-none shadow-none focus-visible:ring-0 text-base font-semibold px-0 h-auto bg-transparent"
            placeholder="Untitled Document"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2 text-gray-600">
            <Download size={16} />
            Export
          </Button>
          <Button variant="outline" size="sm" className="gap-2 text-gray-600">
            <Sparkles size={16} />
            AI Audit
          </Button>
          <Button variant="outline" size="sm" className="gap-2 text-gray-600">
            <Share2 size={16} />
            Share
          </Button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="h-12 bg-white border-b border-gray-100 flex items-center px-6 gap-1">
        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-gray-900 hover:bg-gray-100">
          <Bold size={16} />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-gray-900 hover:bg-gray-100">
          <Italic size={16} />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-gray-900 hover:bg-gray-100">
          <Underline size={16} />
        </Button>
        <Separator orientation="vertical" className="h-4 mx-2" />
        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-gray-900 hover:bg-gray-100">
          <AlignLeft size={16} />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-gray-900 hover:bg-gray-100">
          <AlignCenter size={16} />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-gray-900 hover:bg-gray-100">
          <AlignRight size={16} />
        </Button>
        <Separator orientation="vertical" className="h-4 mx-2" />
        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-gray-900 hover:bg-gray-100">
          <List size={16} />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-gray-900 hover:bg-gray-100">
          <ListOrdered size={16} />
        </Button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto bg-white">
        <DocumentEditor 
          initialData={initialContent} 
          onSave={onSave}
        />
      </div>
    </div>
  );
}
