
import { GoogleGenAI, Type } from "@google/genai";
import { Greeting } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSmartGreeting = async (): Promise<Greeting> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: 'Generate a creative "Hello World" greeting in a random language with context and pronunciation.',
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          message: {
            type: Type.STRING,
            description: 'The translated "Hello World" message.',
          },
          language: {
            type: Type.STRING,
            description: 'The name of the language used.',
          },
          context: {
            type: Type.STRING,
            description: 'A brief context about the language or the greeting style.',
          },
          pronunciation: {
            type: Type.STRING,
            description: 'Phonetic pronunciation of the greeting.',
          },
        },
        required: ["message", "language", "context"],
        propertyOrdering: ["message", "language", "context", "pronunciation"],
      },
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("No response from Gemini API");
  }

  return JSON.parse(text) as Greeting;
};
