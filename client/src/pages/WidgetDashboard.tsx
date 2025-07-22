import { EnhancedWidgetDashboard } from '@/components/EnhancedWidgetDashboard';
import { useQuery } from '@tanstack/react-query';
import { Facility } from '@shared/schema';

export default function WidgetDashboard() {
  // Fetch facilities for the widget configuration
  const { data: facilities = [], isLoading } = useQuery<Facility[]>({
    queryKey: ['/api/facilities'],
    queryFn: () => fetch('/api/facilities').then(res => res.json()),
  });

  if (isLoading) {
    return (
      <div className="h-screen overflow-hidden relative">
        {/* Background Effects */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 cyber-grid opacity-20" />
        </div>
        
        <div className="h-full flex items-center justify-center relative z-10">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400 mx-auto mb-4"></div>
            <p className="text-slate-400">Loading facilities...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen overflow-hidden relative">
      {/* Enhanced Background with Matrix Effect */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 cyber-grid opacity-20" />
        
        {/* Matrix Rain Effect */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-px bg-gradient-to-b from-transparent via-[hsl(120,100%,70%)] to-transparent opacity-20"
              style={{
                left: `${i * 7}%`,
                height: '100px',
                animation: `matrix-rain ${3 + Math.random() * 4}s linear infinite`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-[hsl(180,100%,50%)] rounded-full opacity-30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `data-flow ${4 + Math.random() * 6}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="h-screen p-6 relative z-10 overflow-y-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-3 h-3 bg-cyan-400 rounded-full animate-ping"></div>
            <h1 className="text-3xl font-bold text-white">
              Widget Dashboard
            </h1>
          </div>
          <p className="text-slate-400">
            Configure and customize your monitoring dashboard with draggable widgets
          </p>
        </div>

        {/* Dashboard Component */}
        <EnhancedWidgetDashboard facilities={facilities} />
      </div>
    </div>
  );
}