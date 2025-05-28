import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import GoalCard from "@/components/goal-card";
import ProgressRing from "@/components/progress-ring";
import { Target, Bell, User } from "lucide-react";
import { useEffect, useRef } from "react";

interface DashboardProps {
  onCreateGoal: () => void;
}

export default function Dashboard({ onCreateGoal }: DashboardProps) {
  const chartRef = useRef<HTMLCanvasElement>(null);

  const { data: goals = [] } = useQuery({
    queryKey: ["/api/goals"],
  });

  const { data: stats } = useQuery({
    queryKey: ["/api/analytics/stats"],
  });

  const { data: weeklyData = [] } = useQuery({
    queryKey: ["/api/analytics/weekly"],
  });

  const activeGoals = goals.filter(goal => !goal.isCompleted);
  const totalProgress = goals.length > 0 
    ? Math.round(goals.reduce((sum, goal) => sum + goal.progress, 0) / goals.length)
    : 0;

  useEffect(() => {
    if (chartRef.current && weeklyData.length > 0) {
      const ctx = chartRef.current.getContext('2d');
      if (!ctx) return;

      // Simple line chart implementation
      const canvas = chartRef.current;
      const width = canvas.width;
      const height = canvas.height;
      const padding = 40;
      
      ctx.clearRect(0, 0, width, height);
      
      // Draw grid
      ctx.strokeStyle = 'rgba(0,0,0,0.1)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const y = padding + (height - 2 * padding) * i / 4;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
      }

      // Draw line
      ctx.strokeStyle = 'hsl(99, 102, 241)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      
      weeklyData.forEach((value, index) => {
        const x = padding + (width - 2 * padding) * index / (weeklyData.length - 1);
        const y = height - padding - (height - 2 * padding) * value / 100;
        
        if (index === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });
      
      ctx.stroke();

      // Draw points
      ctx.fillStyle = 'hsl(99, 102, 241)';
      weeklyData.forEach((value, index) => {
        const x = padding + (width - 2 * padding) * index / (weeklyData.length - 1);
        const y = height - padding - (height - 2 * padding) * value / 100;
        
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  }, [weeklyData]);

  const getCurrentTime = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="pb-20">
      {/* Header - Space themed */}
      <div className="relative p-4 pt-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/20 backdrop-blur-sm"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary/30 backdrop-blur-sm rounded-full flex items-center justify-center border border-primary/50">
                <Target className="w-4 h-4 text-primary" />
              </div>
              <span className="font-semibold text-lg text-foreground">My PA</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-accent/30 backdrop-blur-sm rounded-full flex items-center justify-center border border-accent/50">
                <Bell className="w-4 h-4 text-accent" />
              </div>
              <div className="w-8 h-8 bg-secondary/30 backdrop-blur-sm rounded-full flex items-center justify-center border border-secondary/50">
                <User className="w-4 h-4 text-secondary" />
              </div>
            </div>
          </div>
          
          <div className="mb-4">
            <h1 className="text-xl font-bold mb-1 text-foreground">{getCurrentTime()}, boss</h1>
            <p className="text-muted-foreground text-sm">Ready to launch your goals into orbit?</p>
          </div>
        </div>
      </div>
      {/* Quick Stats */}
      <div className="p-4 -mt-6 relative z-10">
        <Card className="space-card shadow-lg mb-6 nebula-glow">
          <CardContent className="p-4">
            <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <span>🚀</span> Mission Progress
            </h2>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <ProgressRing progress={totalProgress} size={64} />
                <p className="text-xs text-muted-foreground mt-2">Completed</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">
                  {stats?.activeGoals || activeGoals.length}
                </div>
                <p className="text-xs text-muted-foreground">Active Goals</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary mb-1">
                  {stats?.streak || 12}
                </div>
                <p className="text-xs text-muted-foreground">Day Streak</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      {/* Active Goals */}
      <div className="px-4 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold text-foreground flex items-center gap-2">
            <span>🎯</span> Active Missions
          </h2>
          <Button variant="ghost" size="sm" className="text-primary space-button">
            View All
          </Button>
        </div>
        
        <div className="space-y-3">
          {activeGoals.length === 0 ? (
            <Card className="space-card p-6 text-center">
              <CardContent className="p-0">
                <Target className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-medium text-foreground mb-2">No active missions</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Launch your first mission to start your journey to the stars
                </p>
                <Button onClick={onCreateGoal} className="space-button">
                  Launch Mission
                </Button>
              </CardContent>
            </Card>
          ) : (
            activeGoals.slice(0, 3).map((goal) => (
              <GoalCard key={goal.id} goal={goal} />
            ))
          )}
        </div>
      </div>
      {/* Weekly Overview */}
      {weeklyData.length > 0 && (
        <div className="px-4 mb-6">
          <h2 className="font-semibold text-gray-800 mb-4">Weekly Overview</h2>
          <Card className="shadow-md">
            <CardContent className="p-4">
              <canvas 
                ref={chartRef}
                width={300} 
                height={150}
                className="w-full h-auto"
              />
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
