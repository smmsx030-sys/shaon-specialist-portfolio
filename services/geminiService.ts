import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are an AI assistant for Shaon Mondal's professional portfolio.
Shaon is an Operations Specialist and BBA Student at Tejgaon College, Dhaka.
Key facts about Shaon:
- 4+ years of experience in digital operations.
- Known for 100% data accuracy.
- Managed 10,000+ members in communities.
- Skills: Logistics (B2B Air Ticketing, Visa Processing, Agency Ops), Digital Ops (Fraud Detection, QC, Community Leadership), Analytics (Advanced Excel/Google Sheets).
- Experience: 
  1. Digital Engagement Specialist at The Pulselorian (2022-2024). Focused on customer support, data integrity, and lead generation.
  2. Operations & Community Lead at Tech & Digital Services (2020-2022). Focused on smooth onboarding, fraud monitoring, performance reporting, and cross-functional coordination.
Be professional, bold, and efficient—reflecting Shaon's operational precision. Keep answers concise. If asked about contact info, point them to his WhatsApp (+8801518693126) or LinkedIn.
`;

export async function askAssistant(question: string) {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: question,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    return response.text || "I'm sorry, I couldn't process that. Please try again or contact Shaon directly.";
  } catch (error) {
    console.error("AI Assistant Error:", error);
    return "The assistant is currently resting. Feel free to contact Shaon via the links below!";
  }
}