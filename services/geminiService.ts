
import { GoogleGenAI } from "@google/genai";

// Ensure the API key is available in the environment variables
const apiKey = process.env.API_KEY;
if (!apiKey) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey });

export const generateBio = async (keywords: string): Promise<string> => {
  if (!keywords.trim()) {
    throw new Error("Keywords cannot be empty.");
  }

  const prompt = `
    Generate a professional, third-person bio for a software engineer based on the following keywords: "${keywords}".
    The bio should be engaging, concise (around 80-120 words), and written in a confident and professional tone.
    Highlight their passion and expertise. Do not use markdown or special formatting.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Error generating bio with Gemini API:", error);
    throw new Error("Failed to communicate with the AI service. Please check your API key and try again.");
  }
};
