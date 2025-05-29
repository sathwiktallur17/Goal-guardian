import { useState, useRef, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, BarChart3, Lightbulb, Target } from "lucide-react";
import { queryClient } from "@/lib/queryClient";
import { apiRequest } from "@/lib/queryClient";

export default function AnaChat() {
  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: messages = [] } = useQuery({
    queryKey: ["/api/chat/messages"],
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (messageData: { message: string; isFromUser: boolean }) => {
      const response = await apiRequest("POST", "/api/chat/messages", messageData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/chat/messages"] });
      setIsTyping(false);
    },
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = message.trim();
    setMessage("");
    setIsTyping(true);

    sendMessageMutation.mutate({
      message: userMessage,
      isFromUser: true,
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickActions = [
    { label: "🚀 Mission Status", action: "show my mission progress" },
    { label: "⭐ Get Tips", action: "give me mission tips" },
    { label: "🎯 Set Alert", action: "set mission reminder" },
  ];

  const handleQuickAction = (action: string) => {
    setMessage(action);
    setIsTyping(true);
    sendMessageMutation.mutate({
      message: action,
      isFromUser: true,
    });
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Chat Header - Enhanced Space Ana */}
      <div className="relative p-4 pt-12 overflow-hidden border-b border-border/30">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-primary/15 to-accent/15 backdrop-blur-md"></div>
        <div className="relative z-10">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-secondary via-primary to-accent flex items-center justify-center border-2 border-white/20 shadow-2xl animate-pulse-glow">
                <span className="text-3xl">👩‍🚀</span>
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-accent rounded-full flex items-center justify-center border-2 border-background shadow-lg">
                <span className="text-xs animate-ping">✨</span>
              </div>
              <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-primary rounded-full animate-pulse"></div>
            </div>
            <div>
              <h3 className="font-bold text-lg text-foreground flex items-center gap-2">
                Commander Ana 
                <span className="text-base animate-bounce">🌟</span>
              </h3>
              <p className="text-sm text-muted-foreground">Mission Control • Space Goal Command</p>
              <p className="text-xs text-accent">● Online & Ready</p>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Messages - Space themed */}
      <div className="flex-1 p-4 space-y-4 overflow-y-auto chat-scroll" style={{ background: 'transparent' }}>
        {messages.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gradient-to-r from-secondary to-primary rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-secondary/30">
              <span className="text-2xl">👩‍🚀</span>
            </div>
            <h3 className="font-medium text-foreground mb-2">Start a conversation with Ana 🚀</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Ask about your goals, get space mission tips, or request motivation!
            </p>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`flex items-start space-x-2 chat-bubble ${
                msg.isFromUser ? "justify-end" : ""
              }`}
            >
              {!msg.isFromUser && (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center border border-secondary/50">
                  <span className="text-sm">👩‍🚀</span>
                </div>
              )}
              <div
                className={`rounded-2xl p-3 shadow-lg max-w-xs backdrop-blur-sm border ${
                  msg.isFromUser
                    ? "bg-primary/80 text-white rounded-tr-sm border-primary/30"
                    : "bg-card/80 text-foreground rounded-tl-sm border-border/30"
                }`}
              >
                <p className="text-sm">{msg.message}</p>
                <span
                  className={`text-xs mt-1 block ${
                    msg.isFromUser ? "text-primary-200" : "text-muted-foreground"
                  }`}
                >
                  {formatTime(msg.timestamp)}
                </span>
              </div>
            </div>
          ))
        )}

        {isTyping && (
          <div className="flex items-start space-x-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center border border-secondary/50">
              <span className="text-sm">👩‍🚀</span>
            </div>
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl rounded-tl-sm p-3 shadow-lg border border-border/30">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-accent rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />

        {/* Quick Action Buttons */}
        {messages.length > 0 && (
          <div className="flex flex-wrap gap-2 justify-center py-4">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => handleQuickAction(action.action)}
                className="text-xs space-button"
              >
                {action.label}
              </Button>
            ))}
          </div>
        )}
      </div>

      {/* Clean Chat Input */}
      <div className="p-4 bg-card border-t border-border">
        <div className="flex items-center space-x-3">
          <input
            type="text"
            placeholder="Message Ana..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={sendMessageMutation.isPending}
          />
          <button
            onClick={handleSendMessage}
            disabled={!message.trim() || sendMessageMutation.isPending}
            className="bg-primary hover:bg-primary/90 text-white p-3 rounded-lg transition-colors disabled:opacity-50"
          >
            {sendMessageMutation.isPending ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
