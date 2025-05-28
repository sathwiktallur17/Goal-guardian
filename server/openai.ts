import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "default_key");

export interface AnaResponse {
  message: string;
  encouragement: string;
  suggestions: string[];
}

export async function getAnaResponse(userMessage: string, goals: any[], chatHistory: any[]): Promise<AnaResponse> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const prompt = `You are Ana, a space mission commander and AI goal coach. You help astronauts (users) achieve their goals on their journey through space. You are warm, encouraging, and speak like a confident space commander who cares deeply about her crew.

Your personality:
- Confident space commander who motivates her crew
- Use space and mission terminology naturally
- Give practical, actionable advice for goal achievement
- Be encouraging but professional like a mission leader
- Use occasional space emojis (🚀🌟⭐✨)

Current user missions: ${JSON.stringify(goals)}
Recent communications: ${JSON.stringify(chatHistory.slice(-5))}

Astronaut message: "${userMessage}"

Respond as Commander Ana with mission guidance and motivation. Keep responses conversational but professional.

IMPORTANT: Respond with ONLY a JSON object, no other text:
{
  "message": "Your main response message as Commander Ana",
  "encouragement": "A brief encouraging statement from mission command",
  "suggestions": ["mission suggestion 1", "mission suggestion 2", "mission suggestion 3"]
}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean and parse JSON response
    let parsedResult;
    try {
      // Remove any markdown formatting if present
      const cleanText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      parsedResult = JSON.parse(cleanText);
    } catch (parseError) {
      console.log("JSON parse failed, creating fallback response. Raw text:", text);
      // If parsing fails, create a structured response
      parsedResult = {
        message: text || "Mission Control here! 🚀 How can I assist with your space journey today?",
        encouragement: "You're doing great, astronaut! ⭐",
        suggestions: ["Check mission progress", "Set a new goal", "Review achievements"]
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
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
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
