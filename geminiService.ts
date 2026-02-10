
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

export const askGeminiAboutMinecraft = async (query: string): Promise<{ text: string; sources: any[] }> => {
  // Fixed: Use process.env.API_KEY directly for initialization as per @google/genai guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are an expert Minecraft Guide. Answer the following question about Minecraft: ${query}. Be concise and helpful like a wiki.`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    // Fixed: Access the .text property directly (not as a method)
    const text = response.text || "I couldn't find information on that.";
    // Fixed: Extract search grounding chunks for source attribution in the HUD
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    return { text, sources };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return { text: "Error connecting to the Minecraft Knowledge Base.", sources: [] };
  }
};
