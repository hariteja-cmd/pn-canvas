"use client";

import React, { useEffect, useRef, memo } from 'react';
import EditorJS from '@editorjs/editorjs';
// @ts-ignore
import Header from '@editorjs/header';
// @ts-ignore
import List from '@editorjs/list';
// @ts-ignore
import Paragraph from '@editorjs/paragraph';

interface DocumentEditorProps {
  initialData?: any;
  readOnly?: boolean;
  onSave?: (data: any) => void;
}

const DocumentEditor = memo(({ initialData, readOnly = false, onSave }: DocumentEditorProps) => {
  const editorRef = useRef<EditorJS | null>(null);
  const holderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!holderRef.current) return;

    // Prevent double initialization
    if (editorRef.current) return;

    const editor = new EditorJS({
      holder: holderRef.current,
      tools: {
        header: Header,
        list: List,
        paragraph: Paragraph,
      },
      data: initialData,
      readOnly: readOnly,
      placeholder: 'Start writing your document...',
      onChange: async () => {
        if (onSave) {
          const data = await editor.save();
          onSave(data);
        }
      },
      minHeight: 0,
    });

    editorRef.current = editor;

    return () => {
      if (editorRef.current && typeof editorRef.current.destroy === 'function') {
        editorRef.current.destroy();
        editorRef.current = null;
      }
    };
  }, [initialData, readOnly, onSave]);

  return (
    <div className="mx-auto min-h-[842px] w-[100%] bg-white px-16 py-10">
      <style jsx global>{`
        .codex-editor__redactor {
          margin-left: 0 !important;
          margin-right: 0 !important;
          padding-bottom: 0 !important;
        }
        .ce-block__content {
          max-width: none !important;
          margin-left: 0 !important;
        }
        .ce-toolbar__content {
          max-width: none !important;
          margin-left: 0 !important;
        }
      `}</style>
      <div id="editorjs" ref={holderRef} className="prose max-w-none" />
    </div>
  );
});

DocumentEditor.displayName = 'DocumentEditor';

export default DocumentEditor;
