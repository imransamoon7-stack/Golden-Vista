
import { GoogleGenAI } from "@google/genai";
import { Room } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIConciergeResponse = async (query: string, availableRooms: Room[]) => {
  try {
    const roomContext = availableRooms.map(r => 
      `${r.name} (${r.type}): $${r.pricePerNight}/night, max ${r.maxGuests} guests. Amenities: ${r.amenities.join(', ')}.`
    ).join('\n');

    const prompt = `You are the Golden Vista Luxury Hotel Concierge. 
    Help the guest with their inquiry. 
    Current available rooms:
    ${roomContext}
    
    Guest: "${query}"
    
    Provide a helpful, professional, and luxurious response. Recommend specific rooms if applicable. Keep it concise.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-latest',
      contents: prompt,
    });

    return response.text || "I'm sorry, I'm having trouble connecting to the concierge desk. How else can I assist you?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The hotel concierge is currently busy. Please try again in a moment.";
  }
};
