import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState } from "react";
import Dashboard from "@/pages/dashboard";
import Goals from "@/pages/goals";
import AnaChat from "@/pages/ana-chat";
import Analytics from "@/pages/analytics";
import BottomNavigation from "@/components/bottom-navigation";
import CreateGoalDialog from "@/components/create-goal-dialog";

function Router() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isCreateGoalOpen, setIsCreateGoalOpen] = useState(false);

  const renderActiveTab = () => {
    switch (activeTab) {
      case "goals":
        return <Goals onCreateGoal={() => setIsCreateGoalOpen(true)} />;
      case "ana":
        return <AnaChat />;
      case "analytics":
        return <Analytics />;
      default:
        return <Dashboard onCreateGoal={() => setIsCreateGoalOpen(true)} />;
    }
  };

  return (
    <div className="max-w-sm mx-auto bg-white min-h-screen shadow-2xl relative">
      {renderActiveTab()}
      
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      {/* Floating Action Button */}
      <button 
        onClick={() => setIsCreateGoalOpen(true)}
        className="fixed bottom-20 right-4 bg-gradient-to-r from-primary to-secondary text-white p-4 rounded-full shadow-lg transform transition-transform hover:scale-105 z-40"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>

      <CreateGoalDialog 
        open={isCreateGoalOpen} 
        onOpenChange={setIsCreateGoalOpen}
      />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
