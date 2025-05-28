import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useRef } from "react";

export default function Analytics() {
  const monthlyChartRef = useRef<HTMLCanvasElement>(null);

  const { data: stats } = useQuery({
    queryKey: ["/api/analytics/stats"],
  });

  const { data: monthlyData = [] } = useQuery({
    queryKey: ["/api/analytics/monthly"],
  });

  const { data: goals = [] } = useQuery({
    queryKey: ["/api/goals"],
  });

  // Calculate category breakdown
  const categoryBreakdown = goals.reduce((acc, goal) => {
    acc[goal.category] = (acc[goal.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const categoryColors = {
    Work: "hsl(99, 102, 241)", // primary
    Health: "hsl(236, 72, 153)", // secondary
    Learning: "hsl(16, 185, 129)", // accent
    Development: "hsl(245, 101, 101)", // orange
  };

  useEffect(() => {
    if (monthlyChartRef.current && monthlyData.length > 0) {
      const ctx = monthlyChartRef.current.getContext('2d');
      if (!ctx) return;

      const canvas = monthlyChartRef.current;
      const width = canvas.width;
      const height = canvas.height;
      const padding = 40;
      const barWidth = (width - 2 * padding) / monthlyData.length - 20;
      const maxValue = Math.max(...monthlyData);
      
      ctx.clearRect(0, 0, width, height);
      
      // Draw bars
      const colors = [
        "hsl(99, 102, 241)",
        "hsl(236, 72, 153)", 
        "hsl(16, 185, 129)",
        "hsl(245, 101, 101)"
      ];
      
      monthlyData.forEach((value, index) => {
        const x = padding + index * (barWidth + 20);
        const barHeight = (height - 2 * padding) * value / maxValue;
        const y = height - padding - barHeight;
        
        ctx.fillStyle = colors[index % colors.length];
        ctx.fillRect(x, y, barWidth, barHeight);
        
        // Draw value labels
        ctx.fillStyle = '#374151';
        ctx.font = '12px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(value.toString(), x + barWidth / 2, y - 5);
        
        // Draw week labels
        ctx.fillText(`Week ${index + 1}`, x + barWidth / 2, height - 10);
      });
    }
  }, [monthlyData]);

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white p-4 pt-12">
        <h1 className="text-xl font-bold">Analytics</h1>
      </div>

      <div className="p-4">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card className="bg-gradient-to-br from-primary to-secondary text-white">
            <CardContent className="p-4">
              <div className="text-2xl font-bold mb-1">{stats?.totalGoals || 0}</div>
              <div className="text-sm opacity-90">Total Goals</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-accent to-green-400 text-white">
            <CardContent className="p-4">
              <div className="text-2xl font-bold mb-1">{stats?.completedGoals || 0}</div>
              <div className="text-sm opacity-90">Completed</div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-secondary mb-1">{stats?.activeGoals || 0}</div>
              <div className="text-sm text-gray-600">Active Goals</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-accent mb-1">{stats?.averageProgress || 0}%</div>
              <div className="text-sm text-gray-600">Avg Progress</div>
            </CardContent>
          </Card>
        </div>

        {/* Monthly Progress Chart */}
        {monthlyData.length > 0 && (
          <Card className="shadow-md mb-6">
            <CardContent className="p-4">
              <h3 className="font-semibold text-gray-800 mb-4">Monthly Progress</h3>
              <canvas 
                ref={monthlyChartRef}
                width={300} 
                height={200}
                className="w-full h-auto"
              />
            </CardContent>
          </Card>
        )}

        {/* Category Breakdown */}
        <Card className="shadow-md">
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-800 mb-4">Goals by Category</h3>
            {Object.keys(categoryBreakdown).length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>No goals to analyze yet</p>
                <p className="text-sm">Create some goals to see category breakdown</p>
              </div>
            ) : (
              <div className="space-y-3">
                {Object.entries(categoryBreakdown).map(([category, count]) => (
                  <div key={category} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: categoryColors[category] || "#6B7280" }}
                      />
                      <span className="text-sm">{category}</span>
                    </div>
                    <span className="text-sm font-medium">{count} goal{count !== 1 ? 's' : ''}</span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
