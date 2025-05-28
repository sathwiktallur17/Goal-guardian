import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertGoalSchema, insertChatMessageSchema } from "@shared/schema";
import { getAnaResponse, generateDailyCheckIn } from "./openai";

export async function registerRoutes(app: Express): Promise<Server> {
  // Goals routes
  app.get("/api/goals", async (req, res) => {
    try {
      const goals = await storage.getGoals();
      res.json(goals);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch goals" });
    }
  });

  app.post("/api/goals", async (req, res) => {
    try {
      const goalData = insertGoalSchema.parse(req.body);
      const goal = await storage.createGoal(goalData);
      res.json(goal);
    } catch (error) {
      res.status(400).json({ message: "Invalid goal data", error: error.message });
    }
  });

  app.put("/api/goals/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updates = req.body;
      const goal = await storage.updateGoal(id, updates);
      
      if (!goal) {
        return res.status(404).json({ message: "Goal not found" });
      }
      
      res.json(goal);
    } catch (error) {
      res.status(400).json({ message: "Failed to update goal", error: error.message });
    }
  });

  app.delete("/api/goals/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteGoal(id);
      
      if (!deleted) {
        return res.status(404).json({ message: "Goal not found" });
      }
      
      res.json({ message: "Goal deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete goal" });
    }
  });

  // Chat routes
  app.get("/api/chat/messages", async (req, res) => {
    try {
      const messages = await storage.getChatMessages();
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch chat messages" });
    }
  });

  app.post("/api/chat/messages", async (req, res) => {
    try {
      const messageData = insertChatMessageSchema.parse(req.body);
      const userMessage = await storage.createChatMessage(messageData);
      
      if (messageData.isFromUser) {
        // Get Ana's response
        const goals = await storage.getGoals();
        const chatHistory = await storage.getChatMessages();
        const anaResponse = await getAnaResponse(messageData.message, goals, chatHistory);
        
        // Store Ana's response
        const anaMessage = await storage.createChatMessage({
          message: anaResponse.message,
          isFromUser: false,
        });
        
        res.json({ userMessage, anaMessage, suggestions: anaResponse.suggestions });
      } else {
        res.json({ message: userMessage });
      }
    } catch (error) {
      res.status(400).json({ message: "Invalid message data", error: error.message });
    }
  });

  app.get("/api/chat/daily-checkin", async (req, res) => {
    try {
      const goals = await storage.getGoals();
      const checkInMessage = await generateDailyCheckIn(goals);
      res.json({ message: checkInMessage });
    } catch (error) {
      res.status(500).json({ message: "Failed to generate daily check-in" });
    }
  });

  app.delete("/api/chat/messages", async (req, res) => {
    try {
      await storage.clearChatHistory();
      res.json({ message: "Chat history cleared" });
    } catch (error) {
      res.status(500).json({ message: "Failed to clear chat history" });
    }
  });

  // Analytics routes
  app.get("/api/analytics/stats", async (req, res) => {
    try {
      const goals = await storage.getGoals();
      const totalGoals = goals.length;
      const completedGoals = goals.filter(g => g.isCompleted).length;
      const activeGoals = goals.filter(g => !g.isCompleted).length;
      
      // Calculate average progress
      const totalProgress = goals.reduce((sum, goal) => sum + goal.progress, 0);
      const averageProgress = totalGoals > 0 ? Math.round(totalProgress / totalGoals) : 0;
      
      // Calculate streak (simplified - days with any progress updates)
      const streak = 12; // This would normally be calculated from actual activity data
      
      res.json({
        totalGoals,
        completedGoals,
        activeGoals,
        averageProgress,
        streak,
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch analytics" });
    }
  });

  app.get("/api/analytics/weekly", async (req, res) => {
    try {
      // Mock weekly data - in real app this would be calculated from actual progress data
      const weeklyData = [65, 70, 68, 75, 80, 78, 85];
      res.json(weeklyData);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch weekly data" });
    }
  });

  app.get("/api/analytics/monthly", async (req, res) => {
    try {
      // Mock monthly data - in real app this would be calculated from goal completion data
      const monthlyData = [3, 5, 4, 6];
      res.json(monthlyData);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch monthly data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
