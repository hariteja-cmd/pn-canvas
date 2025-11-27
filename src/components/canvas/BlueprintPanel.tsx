"use client";

import React, { useState, useEffect } from 'react';
import { X, Share2, Download, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import DocumentEditor from './DocumentEditor';

interface BlueprintPanelProps {
  isOpen: boolean;
  onClose: () => void;
  blueprintTitle: string;
  blueprintContent: string;
  onBlueprintChange: (content: string) => void;
  documentTitle: string;
  documentContent?: any;
  onDocumentSave?: (data: any) => void;
  onDocumentTitleChange?: (title: string) => void;
}

export function BlueprintPanel({ 
  isOpen, 
  onClose, 
  blueprintTitle,
  blueprintContent,
  onBlueprintChange,
  documentTitle,
  documentContent,
  onDocumentSave,
  onDocumentTitleChange
}: BlueprintPanelProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isVisible) return null;

  return (
    <div 
      className={`fixed inset-y-0 right-0 z-50 w-[80%] bg-white shadow-2xl transition-transform duration-300 ease-in-out flex ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      {/* Left Pane: Blueprint (1/3) */}
      <div className="w-1/3 flex flex-col border-r border-gray-200 bg-gray-50/30">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-100">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X size={20} />
            </Button>
            <span className="font-semibold text-gray-900">{blueprintTitle}</span>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 p-6 overflow-y-auto">
          <textarea
            className="w-full h-full resize-none bg-transparent border-none focus:ring-0 text-sm font-mono text-gray-700 leading-relaxed"
            value={blueprintContent}
            onChange={(e) => onBlueprintChange(e.target.value)}
            placeholder="Enter blueprint details..."
          />
        </div>
      </div>

      {/* Right Pane: Document (2/3) */}
      <div className="w-2/3 flex flex-col bg-white">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-100">
          <div className="flex items-center gap-3 flex-1">
            <Input 
              value={documentTitle} 
              onChange={(e) => onDocumentTitleChange?.(e.target.value)}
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
              <Share2 size={16} />
              Share
            </Button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto bg-white p-8">
          <DocumentEditor 
            initialData={documentContent} 
            onSave={onDocumentSave}
          />
        </div>
      </div>
    </div>
  );
}
