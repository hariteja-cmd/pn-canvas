import Link from "next/link";
import { Sidebar } from "@/components/Sidebar";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Sparkles, SlidersHorizontal, Clock, Star } from "lucide-react";

export default function Home() {
  return (
    <div className="flex h-screen w-full bg-background">
      <Sidebar />
      <main className="flex-1 overflow-auto bg-white">
        <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-6 px-20 py-12">
          {/* Content centered in 8 columns (col-start-3 col-span-8) */}
          <div className="col-span-8 col-start-3 space-y-10">
            
            {/* Header Section */}
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Nov 7</p>
                <h1 className="mt-1 text-3xl text-gray-900">
                  Welcome back,<br />
                  <span className="font-semibold">Hariteja</span>
                </h1>
              </div>
              <Link href="/new">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm">
                  <Plus className="mr-2 h-4 w-4" /> New
                </Button>
              </Link>
            </div>

            {/* Search Section */}
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600">
                <Sparkles className="h-4 w-4" />
              </div>
              <Input 
                className="h-14 rounded-xl border-gray-200 pl-11 pr-10 text-base shadow-sm transition-all focus-visible:ring-1 focus-visible:ring-blue-600 placeholder:text-gray-400" 
                placeholder="Ask anything..." 
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer hover:text-gray-600">
                <SlidersHorizontal className="h-4 w-4" />
              </div>
            </div>

            {/* Tabs & Grid Section */}
            <div className="space-y-6">
              {/* Tabs */}
              <div className="flex items-center space-x-2">
                <button className="flex items-center space-x-2 rounded-lg bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600 transition-colors">
                  <Clock className="h-4 w-4" />
                  <span>Recents</span>
                </button>
                <button className="flex items-center space-x-2 rounded-lg px-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors">
                  <Star className="h-4 w-4" />
                  <span>Favorites</span>
                </button>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Link href="/canvas/123?prompt=Feature%20Development">
                  <ProjectCard 
                    title="Feature Development" 
                    lastViewed="Last viewed 2h ago" 
                    userImage="/placeholder-user.jpg"
                  />
                </Link>
                <Link href="/canvas/456?prompt=Feature%20Development">
                  <ProjectCard 
                    title="Feature Development" 
                    lastViewed="Last viewed 2h ago" 
                    userImage="/placeholder-user.jpg"
                  />
                </Link>
                <Link href="/canvas/789?prompt=Feature%20Development">
                  <ProjectCard 
                    title="Feature Development" 
                    lastViewed="Last viewed 2h ago" 
                    userImage="/placeholder-user.jpg"
                  />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
