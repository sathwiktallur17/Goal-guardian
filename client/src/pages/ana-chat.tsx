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
    { label: "📊 Show Progress", action: "show progress" },
    { label: "💡 Get Tips", action: "give me tips" },
    { label: "🎯 Set Reminder", action: "set reminder" },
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
    <div className="flex flex-col h-screen">
      {/* Chat Header */}
      <div className="bg-gradient-to-r from-secondary to-primary text-white p-4 pt-12">
        <div className="flex items-center space-x-3">
          <img 
            src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150" 
            alt="Ana AI Assistant" 
            className="w-12 h-12 rounded-full object-cover border-2 border-white/30"
          />
          <div>
            <h3 className="font-semibold">Ana</h3>
            <p className="text-sm text-white/80">Your AI Goal Coach</p>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 p-4 space-y-4 overflow-y-auto bg-gray-50 chat-scroll">
        {messages.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gradient-to-r from-secondary to-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-medium text-gray-800 mb-2">Start a conversation with Ana</h3>
            <p className="text-sm text-gray-500 mb-4">
              Ask about your goals, get motivation, or request tips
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
                <img 
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
                  alt="Ana" 
                  className="w-8 h-8 rounded-full object-cover"
                />
              )}
              <div
                className={`rounded-2xl p-3 shadow-sm max-w-xs ${
                  msg.isFromUser
                    ? "bg-primary text-white rounded-tr-sm"
                    : "bg-white text-gray-800 rounded-tl-sm"
                }`}
              >
                <p className="text-sm">{msg.message}</p>
                <span
                  className={`text-xs mt-1 block ${
                    msg.isFromUser ? "text-primary-200" : "text-gray-500"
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
            <img 
              src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
              alt="Ana" 
              className="w-8 h-8 rounded-full object-cover"
            />
            <div className="bg-white rounded-2xl rounded-tl-sm p-3 shadow-sm">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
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
                className="text-xs bg-white/50"
              >
                {action.label}
              </Button>
            ))}
          </div>
        )}
      </div>

      {/* Chat Input */}
      <div className="p-4 bg-white border-t">
        <div className="flex items-center space-x-3">
          <Input
            type="text"
            placeholder="Type a message to Ana..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 rounded-full"
            disabled={sendMessageMutation.isPending}
          />
          <Button
            onClick={handleSendMessage}
            size="sm"
            className="bg-primary hover:bg-primary/90 rounded-full p-2"
            disabled={!message.trim() || sendMessageMutation.isPending}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
