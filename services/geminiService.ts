import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API Key for Gemini is missing.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateSupportResponse = async (
  query: string,
  context: string
): Promise<string> => {
  const ai = getClient();
  if (!ai) return "I'm sorry, my AI brain is currently disconnected. Please check the API key.";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `User Query: ${query}`,
      config: {
        systemInstruction: `You are PinCloud's expert hosting support assistant. 
        You help users with game server configuration (Minecraft, Rust, etc.), Linux VPS troubleshooting, and billing questions.
        Be concise, technical but friendly. 
        Context about the user's current view: ${context}.
        If the user asks about pricing, mention our Starter ($5), Pro ($15), and Ultimate ($30) plans.`,
      }
    });
    return response.text || "I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error while processing your request.";
  }
};