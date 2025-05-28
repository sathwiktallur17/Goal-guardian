import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import GoalCard from "@/components/goal-card";
import { Plus, Code, Heart, BookOpen, Briefcase } from "lucide-react";
import { useState } from "react";

interface GoalsProps {
  onCreateGoal: () => void;
}

const categoryIcons = {
  Work: Briefcase,
  Health: Heart,
  Learning: BookOpen,
  Development: Code,
};

const categories = ["All", "Work", "Health", "Learning", "Development"];

export default function Goals({ onCreateGoal }: GoalsProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const { data: goals = [] } = useQuery({
    queryKey: ["/api/goals"],
  });

  const filteredGoals = selectedCategory === "All" 
    ? goals 
    : goals.filter(goal => goal.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    const Icon = categoryIcons[category] || Code;
    return <Icon className="w-4 h-4" />;
  };

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white p-4 pt-12">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">My Goals</h1>
          <Button 
            onClick={onCreateGoal}
            size="sm"
            className="bg-white/20 hover:bg-white/30 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Goal
          </Button>
        </div>
      </div>

      <div className="p-4">
        {/* Category Filter */}
        <div className="flex space-x-2 mb-6 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={`whitespace-nowrap ${
                selectedCategory === category 
                  ? "bg-primary text-white" 
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Goals List */}
        <div className="space-y-4">
          {filteredGoals.length === 0 ? (
            <Card className="p-8 text-center">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Plus className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="font-medium text-gray-800 mb-2">
                  {selectedCategory === "All" ? "No goals yet" : `No ${selectedCategory.toLowerCase()} goals`}
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  Create your first goal to start tracking your progress
                </p>
                <Button onClick={onCreateGoal} className="bg-primary hover:bg-primary/90">
                  Create Goal
                </Button>
              </CardContent>
            </Card>
          ) : (
            filteredGoals.map((goal) => (
              <Card key={goal.id} className="shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-white">
                        {getCategoryIcon(goal.category)}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-800">{goal.title}</h3>
                        {goal.description && (
                          <p className="text-sm text-gray-500">{goal.description}</p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-primary">{goal.progress}%</div>
                      {goal.isCompleted && (
                        <Badge variant="secondary" className="mt-1">Completed</Badge>
                      )}
                    </div>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                    <div 
                      className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-300" 
                      style={{ width: `${goal.progress}%` }}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>Started {new Date(goal.createdAt).toLocaleDateString()}</span>
                    <span>Due {new Date(goal.deadline).toLocaleDateString()}</span>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
