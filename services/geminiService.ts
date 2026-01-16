
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getMissionBrief = async (score: number, level: number) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a high-tech tactical AI commander for a stealth drone courier operation. 
      The current mission level is ${level} and the score is ${score}.
      Provide a short, 1-sentence tactical briefing or advice to the pilot in a cyberpunk/military style. 
      Keep it short, immersive, and strictly focused on drone flight or stealth logistics.`,
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    });

    return response.text?.trim() || "COMMS OFFLINE. PROCEED WITH CAUTION.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "TACTICAL AI ENCOUNTERED AN ERROR. FLY SAFE.";
  }
};
