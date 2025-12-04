import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API Key missing");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateBlogTopic = async (): Promise<string> => {
  const ai = getAiClient();
  if (!ai) return "Systemische Beratung: Neue Perspektiven (AI nicht verfügbar)";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Generiere einen kurzen, inspirierenden Diskussionstitel oder eine Frage für ein Forum über systemische Beratung und psychische Gesundheit. Bitte nur einen Satz auf Deutsch.",
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error generating topic:", error);
    return "Wie beeinflussen Systeme unser Wohlbefinden?";
  }
};