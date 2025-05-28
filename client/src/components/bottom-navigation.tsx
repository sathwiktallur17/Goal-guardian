import { Home, Target, Bot, BarChart3 } from "lucide-react";

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "goals", label: "Goals", icon: Target },
  { id: "ana", label: "Ana", icon: Bot },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
];

export default function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  return (
    <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-sm bg-white border-t border-gray-200 z-50">
      <div className="flex justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className="nav-item flex flex-col items-center p-2 relative"
            >
              <Icon 
                className={`w-5 h-5 mb-1 ${
                  isActive ? "text-primary" : "text-gray-400"
                }`} 
              />
              <span 
                className={`text-xs ${
                  isActive 
                    ? "text-primary font-medium" 
                    : "text-gray-400"
                }`}
              >
                {item.label}
              </span>
              
              {/* Notification dot for Ana tab */}
              {item.id === "ana" && (
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-secondary rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
