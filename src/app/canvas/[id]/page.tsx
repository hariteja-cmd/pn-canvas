"use client";

import { useSearchParams, useParams } from "next/navigation";
import FlowCanvas from "@/components/canvas/FlowCanvas";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Share2, MoreHorizontal, Play } from "lucide-react";
import Link from "next/link";

export default function CanvasPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const prompt = searchParams.get("prompt") || "";
  const id = params.id as string;

  return (
    <div className="flex h-screen flex-col bg-white">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-gray-500 hover:text-gray-900 transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <span className="text-xl font-medium text-gray-600">{prompt || "New Space"}</span>
        </div>
        
        <div className="flex items-center gap-2">
          <Button className="h-8 gap-2 bg-indigo-600 hover:bg-indigo-700 text-white">
            <Play className="h-4 w-4" />
            Run
          </Button>
          <Button variant="outline" size="sm" className="h-8 gap-2 text-gray-600">
            <Share2 className="h-4 w-4" />
            Share
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </header>

      {/* Canvas Area */}
      <main className="relative flex-1 overflow-hidden">
        <FlowCanvas prompt={prompt} />
      </main>
    </div>
  );
}
