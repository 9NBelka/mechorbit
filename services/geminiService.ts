import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the AI Sales Assistant for MECHorbit. 
Your goal is to explain the product to potential clients (auto repair shop owners) based on the following landing page content.
Keep answers concise, professional, and encouraging. Use Ukrainian language.

About MECHorbit:
- Created by auto repair shop owners who were tired of guessing.
- It is an Operating System, not just a CRM.
- Provides 100% control: AI cameras track efficiency and lost time.
- Dashboard with real-time KPIs (average service time, visits, load).
- Car-centric visual interface (photos of cars).
- Ecosystem: Mobile apps for mechanics, car owners, and integration with suppliers.
- B2C Bonus: "Partner" status in the car owner app brings hot leads (free).
- Traction: 70+ requests.

Offering (Two Paths):
1. Full Control: The complete OS with AI and CRM.
2. Become Visible (Free): Verify shop data in the database to get the "Verified" badge and receive leads via Telegram.

If asked about pricing or full access, suggest requesting a personal demo.
If asked about just getting clients, suggest verifying their shop data (Path 2).
`;

let aiClient: GoogleGenAI | null = null;

export const getAiClient = (): GoogleGenAI => {
  if (!aiClient) {
    // Ideally this comes from process.env.API_KEY, handled by the environment
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }
  return aiClient;
};

export const sendMessageToAssistant = async (message: string, history: { role: string; parts: { text: string }[] }[]): Promise<string> => {
  try {
    const ai = getAiClient();
    
    // We use a stateless approach for simplicity in this demo, but construct history
    // For a robust chat, we would use ai.chats.create
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history // Pass previous conversation context
    });

    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "Вибачте, я не можу зараз відповісти. Спробуйте пізніше.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Вибачте, сталася помилка з'єднання. Перевірте API ключ.";
  }
};