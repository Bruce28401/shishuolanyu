
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generatePatternDescription = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `你是一名非遗蓝染大师。请根据以下灵感，为一个新的蓝染作品设计一个富有诗意且技术细节丰富的纹样方案：${prompt}。输出必须包含：纹样名称、寓意、主要技法（如扎、缝、夹、蜡等）、视觉效果描述。`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            meaning: { type: Type.STRING },
            technique: { type: Type.STRING },
            visualEffect: { type: Type.STRING },
          },
          required: ["name", "meaning", "technique", "visualEffect"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Pattern Generation Error:", error);
    return null;
  }
};
