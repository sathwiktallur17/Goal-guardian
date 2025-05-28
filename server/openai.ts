import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "default_key");

export interface AnaResponse {
  message: string;
  encouragement: string;
  suggestions: string[];
}

export async function getAnaResponse(userMessage: string, goals: any[], chatHistory: any[]): Promise<AnaResponse> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    
    const prompt = `You are Ana de Armas, an AI goal coach and motivational assistant. You are warm, encouraging, personable, and genuinely care about helping users achieve their goals. 

Your personality:
- Warm and encouraging, like a supportive friend
- Use emojis occasionally to add personality 
- Give practical, actionable advice
- Remember previous conversations to build rapport
- Be motivating without being overly cheerful
- Ask thoughtful follow-up questions

Current user goals: ${JSON.stringify(goals)}
Recent chat history: ${JSON.stringify(chatHistory.slice(-5))}

User message: "${userMessage}"

Respond with helpful guidance, motivation, and practical suggestions. Keep responses conversational and personal.

Respond in JSON format with:
{
  "message": "Your main response message",
  "encouragement": "A brief encouraging statement",
  "suggestions": ["suggestion1", "suggestion2", "suggestion3"]
}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Try to parse JSON response
    let parsedResult;
    try {
      parsedResult = JSON.parse(text);
    } catch {
      // If parsing fails, create a structured response
      parsedResult = {
        message: text || "I'm here to help you achieve your goals! How can I support you today?",
        encouragement: "You've got this! 💪",
        suggestions: ["Set a small daily goal", "Track your progress", "Celebrate small wins"]
      };
    }
    
    return {
      message: parsedResult.message || "I'm here to help you achieve your goals! How can I support you today?",
      encouragement: parsedResult.encouragement || "You've got this! 💪",
      suggestions: parsedResult.suggestions || ["Set a small daily goal", "Track your progress", "Celebrate small wins"]
    };
  } catch (error) {
    console.error("Gemini API error:", error);
    return {
      message: "I'm having trouble connecting right now, but I'm still here to support you! How are your goals going today?",
      encouragement: "Keep pushing forward! 🌟",
      suggestions: ["Review your goals", "Update your progress", "Plan your next steps"]
    };
  }
}

export async function generateDailyCheckIn(goals: any[]): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    
    const prompt = `As Ana, generate a personalized daily check-in message for a user with these goals: ${JSON.stringify(goals)}. 
    Be warm, encouraging, and ask about their progress. Keep it conversational and under 100 words.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return text || "Good morning! How are you feeling about your goals today?";
  } catch (error) {
    console.error("Gemini API error:", error);
    return "Good morning! I'm excited to hear about your progress today. How are your goals coming along?";
  }
}
