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
    <div className="max-w-sm mx-auto bg-card/20 backdrop-blur-lg min-h-screen shadow-2xl relative border border-border/30 rounded-3xl overflow-hidden">
      {renderActiveTab()}
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      {/* Epic Floating Action Button */}
      <button 
        onClick={() => setIsCreateGoalOpen(true)}
        className="fixed bottom-20 right-4 group z-40"
      >
        <div className="relative">
          {/* Outer glow ring */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent rounded-full blur-lg opacity-60 group-hover:opacity-80 animate-pulse-glow"></div>
          
          {/* Main button */}
          <div className="relative bg-gradient-to-br from-primary via-secondary to-accent p-4 rounded-full shadow-2xl transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-90 border border-white/20">
            {/* Inner shine */}
            <div className="absolute inset-1 bg-gradient-to-tr from-white/20 to-transparent rounded-full"></div>
            
            {/* Icon */}
            <svg className="w-7 h-7 text-white relative z-10 drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
            </svg>
            
            {/* Particle effects */}
            <div className="absolute -inset-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute top-0 left-1/2 w-1 h-1 bg-accent rounded-full animate-ping"></div>
              <div className="absolute bottom-0 right-1/4 w-1 h-1 bg-secondary rounded-full animate-ping" style={{animationDelay: '0.5s'}}></div>
              <div className="absolute top-1/4 right-0 w-1 h-1 bg-primary rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
            </div>
          </div>
        </div>
        
        {/* Floating label */}
        <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-card/90 backdrop-blur-sm px-3 py-1 rounded-lg border border-border/50 opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap">
          <span className="text-sm font-medium text-foreground">🚀 Launch Mission</span>
        </div>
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
