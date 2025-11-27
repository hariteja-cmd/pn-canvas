"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Wand2, LayoutTemplate, Code, BookOpen, Paperclip, Link as LinkIcon, Zap, Sparkles } from "lucide-react";

export default function NewDocument() {
  const router = useRouter();
  const [selectedAgent, setSelectedAgent] = useState("Auto");
  const [inputValue, setInputValue] = useState("");

  const handleCreate = () => {
    if (!inputValue.trim()) return;
    
    // Generate a random ID for the new canvas
    const newId = Math.random().toString(36).substring(2, 9);
    
    // Redirect to the canvas page with the prompt
    router.push(`/canvas/${newId}?prompt=${encodeURIComponent(inputValue)}`);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 px-6 py-4">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-gray-500 hover:text-gray-900 transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <span className="text-xl font-medium text-gray-600">New Space</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-3xl px-6 py-12">
        
        {/* Templates Section */}
        <div className="mb-8">
          <h2 className="mb-4 text-sm font-medium text-gray-500">Pick an agent to create your space</h2>
          <div className="grid grid-cols-4 gap-4">
            {/* Auto Template */}
            <button 
              onClick={() => setSelectedAgent("Auto")}
              className={`group flex flex-col items-start justify-between rounded-xl border p-4 text-left transition-all hover:shadow-sm ${
                selectedAgent === "Auto" 
                  ? "border-blue-600 bg-blue-50/30 ring-1 ring-blue-600" 
                  : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              <div className="mb-3 rounded-lg bg-blue-100 p-2 text-blue-600 group-hover:bg-blue-200">
                <Wand2 className="h-5 w-5" />
              </div>
              <div>
                <div className="font-medium text-gray-900">Auto</div>
                <div className="text-xs text-gray-500">2 line description</div>
              </div>
            </button>

            {/* Hiring Template */}
            <button 
              onClick={() => setSelectedAgent("Hiring")}
              className={`group flex flex-col items-start justify-between rounded-xl border p-4 text-left transition-all hover:shadow-sm ${
                selectedAgent === "Hiring" 
                  ? "border-blue-600 bg-blue-50/30 ring-1 ring-blue-600" 
                  : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              <div className="mb-3 rounded-lg bg-blue-50 p-2 text-blue-600">
                <LayoutTemplate className="h-5 w-5" />
              </div>
              <div>
                <div className="font-medium text-gray-900">Hiring</div>
                <div className="text-xs text-gray-500">2 line description</div>
              </div>
            </button>

            {/* Marketing Campaign Template */}
            <button 
              onClick={() => setSelectedAgent("Marketing")}
              className={`group flex flex-col items-start justify-between rounded-xl border p-4 text-left transition-all hover:shadow-sm ${
                selectedAgent === "Marketing" 
                  ? "border-blue-600 bg-blue-50/30 ring-1 ring-blue-600" 
                  : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              <div className="mb-3 rounded-lg bg-blue-50 p-2 text-blue-600">
                <Code className="h-5 w-5" />
              </div>
              <div>
                <div className="font-medium text-gray-900">Marketing Campaign</div>
                <div className="text-xs text-gray-500">2 line description</div>
              </div>
            </button>

            {/* View All */}
            <button className="group flex flex-col items-start justify-between rounded-xl border border-gray-200 bg-white p-4 text-left transition-all hover:border-gray-300 hover:bg-gray-50 hover:shadow-sm">
              <div className="mb-3 rounded-lg bg-blue-50 p-2 text-blue-600">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-1 font-medium text-gray-900">
                  View all <ArrowLeft className="h-3 w-3 rotate-180" />
                </div>
                <div className="text-xs text-gray-500">120 templates</div>
              </div>
            </button>
          </div>
        </div>

        {/* Input Area */}
        <div className="relative rounded-xl border border-gray-200 bg-white shadow-sm transition-all">
          <textarea
            className="min-h-[200px] w-full resize-none rounded-t-xl border-0 bg-transparent p-6 text-lg placeholder:text-gray-400 focus:ring-0"
            placeholder="Write your thoughts, ideas or requirements here ..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          
          {/* Context Bar */}
          <div className="flex items-center justify-between px-4 py-3 rounded-b-xl">
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">Add context:</span>
              <div className="flex items-center gap-2">
                <button className="rounded-md p-1.5 text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-colors">
                  <Paperclip className="h-4 w-4" />
                </button>
                <button className="rounded-md p-1.5 text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-colors">
                  <LinkIcon className="h-4 w-4" />
                </button>
                <button className="rounded-md p-1.5 text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-colors">
                  <Zap className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            {inputValue.trim() && (
              <Button 
                onClick={handleCreate}
                className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-all animate-in fade-in zoom-in duration-200"
              >
                <Sparkles className="mr-2 h-4 w-4" /> Create
              </Button>
            )}
          </div>
        </div>

      </main>
    </div>
  );
}
