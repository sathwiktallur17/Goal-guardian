import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface Goal {
  id: number;
  title: string;
  description?: string;
  category: string;
  deadline: string;
  progress: number;
  isCompleted: boolean;
  createdAt: string;
}

interface GoalCardProps {
  goal: Goal;
}

export default function GoalCard({ goal }: GoalCardProps) {
  const { toast } = useToast();

  const updateProgressMutation = useMutation({
    mutationFn: async (newProgress: number) => {
      const response = await apiRequest("PUT", `/api/goals/${goal.id}`, {
        progress: newProgress
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/goals"] });
      queryClient.invalidateQueries({ queryKey: ["/api/analytics/stats"] });
      toast({
        title: "Progress updated!",
        description: "Your goal progress has been updated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update progress. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleUpdateProgress = () => {
    const increment = Math.min(10, 100 - goal.progress);
    if (increment > 0) {
      updateProgressMutation.mutate(goal.progress + increment);
    }
  };

  const getDaysLeft = () => {
    const deadline = new Date(goal.deadline);
    const today = new Date();
    const diffTime = deadline.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return "Overdue";
    if (diffDays === 0) return "Due today";
    if (diffDays === 1) return "1 day left";
    return `${diffDays} days left`;
  };

  const getProgressColor = () => {
    if (goal.progress >= 80) return "from-accent to-green-400";
    if (goal.progress >= 50) return "from-primary to-secondary";
    return "from-secondary to-accent";
  };

  return (
    <Card className="goal-card shadow-md hover:shadow-lg transition-all duration-200">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-medium text-gray-800 mb-1">{goal.title}</h3>
            <p className="text-sm text-gray-500">{goal.category}</p>
          </div>
          <div className="text-right">
            <div className="text-sm font-semibold text-primary">{goal.progress}%</div>
            <div className="text-xs text-gray-500">{getDaysLeft()}</div>
          </div>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
          <div 
            className={`bg-gradient-to-r ${getProgressColor()} h-2 rounded-full transition-all duration-300`}
            style={{ width: `${goal.progress}%` }}
          />
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Calendar className="w-3 h-3 text-gray-400" />
            <span className="text-xs text-gray-500">
              Due {new Date(goal.deadline).toLocaleDateString()}
            </span>
          </div>
          {!goal.isCompleted && goal.progress < 100 && (
            <Button 
              size="sm" 
              onClick={handleUpdateProgress}
              disabled={updateProgressMutation.isPending}
              className="bg-accent hover:bg-accent/90 text-white text-xs px-3 py-1"
            >
              {updateProgressMutation.isPending ? "Updating..." : "Update"}
            </Button>
          )}
          {goal.isCompleted && (
            <Badge variant="secondary" className="text-xs">
              Completed
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
