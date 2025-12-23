
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";

// Always use new GoogleGenAI({ apiKey: process.env.API_KEY }) as per guidelines.
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const askChristos = async (prompt: string, systemInstruction: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction: systemInstruction,
      temperature: 0.7,
    }
  });
  // Use .text property directly, do not call as a method.
  return response.text;
};

export const visualizeVerse = async (verse: string) => {
  const ai = getAI();
  const prompt = `A cinematic, holy, and high-quality artistic depiction of the biblical verse: "${verse}". Style: classical oil painting or modern sacred art, serene lighting, 4k resolution.`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [{ text: prompt }] },
    config: {
      imageConfig: {
        aspectRatio: "16:9"
      }
    }
  });

  // Iterate through parts to find the image data.
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};

export const getBiblicalInsights = async (topic: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Provide deep theological insights and 3 relevant verses for: ${topic}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          theology: { type: Type.STRING },
          verses: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                ref: { type: Type.STRING },
                text: { type: Type.STRING }
              },
              required: ["ref", "text"]
            }
          }
        },
        required: ["summary", "theology", "verses"]
      }
    }
  });
  // Use .text property directly and trim for JSON parsing.
  const jsonStr = response.text?.trim() || '{}';
  return JSON.parse(jsonStr);
};
