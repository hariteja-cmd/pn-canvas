import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface ProjectCardProps {
  title: string;
  lastViewed: string;
  userImage?: string;
}

export function ProjectCard({ title, lastViewed, userImage }: ProjectCardProps) {
  return (
    <div className="group relative flex flex-col rounded-2xl border bg-white p-1 shadow-sm transition-all hover:shadow-md">
      <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-50">
        {/* Dotted pattern */}
        <div 
          className="h-full w-full opacity-50"
          style={{ 
            backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', 
            backgroundSize: '20px 20px' 
          }}
        >
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="font-semibold text-gray-900">{title}</h3>
            <p className="text-xs text-gray-500">{lastViewed}</p>
          </div>
          <Avatar className="h-6 w-6 border border-white shadow-sm">
            <AvatarImage src={userImage} />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </div>
  );
}
