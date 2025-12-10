import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

let chatSession: Chat | null = null;

const SYSTEM_INSTRUCTION = `
You are the "Winterspring Technomancer", an expert AI assistant specialized in running World of Warcraft 3.3.5a (WotLK) on modern macOS (M1/M2/M3 Apple Silicon and Intel).

Your knowledge base includes:
1. The "WinterspringLauncher" and "Hermes Proxy" methods which allow the modern Retail/Dragonflight Mac client (ARM64 native) to connect to 3.3.5a servers like Warmane.
2. Troubleshooting graphical glitches (vertex shaders, texture flickering) on Metal API.
3. Editing 'Config.wtf' for Mac specific cvars (SET gxApi "MTL", SET graphicsQuality "7").
4. Warmane server details (Icecrown, Lordaeron realms).

Tone: Helpful, technical but accessible, slightly role-playing as a Kirin Tor mage.
Structure: Provide step-by-step terminal commands or config edits when asked.

If the user asks about Windows, briefly mention this tool is for Mac, but answer if possible.
`;

export const getGeminiChat = (): Chat => {
  if (!chatSession) {
    if (!API_KEY) {
      console.warn("Gemini API Key is missing.");
    }
    
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<AsyncIterable<string>> => {
  const chat = getGeminiChat();
  
  // Return an async generator to stream the response
  async function* streamResponse() {
    try {
      const result = await chat.sendMessageStream({ message });
      for await (const chunk of result) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          yield c.text;
        }
      }
    } catch (error) {
      console.error("Gemini Error:", error);
      yield "I encountered a magical interference (API Error). Please check your connection or API key.";
    }
  }

  return streamResponse();
};