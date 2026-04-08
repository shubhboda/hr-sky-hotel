import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getRoomRecommendation(preferences: string, availableRooms: any[]) {
  const prompt = `Based on the following guest preferences: "${preferences}", and these available rooms: ${JSON.stringify(availableRooms)}, recommend the best room. Explain why in a luxury tone.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      systemInstruction: "You are a luxury hotel concierge at HR SKY. Your tone is elegant, sophisticated, and highly professional.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          recommendedRoomId: { type: Type.STRING },
          reasoning: { type: Type.STRING }
        },
        required: ["recommendedRoomId", "reasoning"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
}
