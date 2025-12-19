
import { GoogleGenAI, Type } from "@google/genai";
import { AppMode } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTIONS = {
  [AppMode.TEXT_GEN]: "You are a professional creative writer. Generate high-quality, engaging, and contextually relevant text based on the user's prompt. Focus on clarity, tone, and stylistic consistency.",
  [AppMode.QA]: "You are a highly knowledgeable expert assistant. Provide accurate, grounded, and concise answers to user questions. If you are unsure, state that clearly rather than hallucinating.",
  [AppMode.SUMMARIZATION]: "You are an expert editor specializing in summarization. Distill long texts into concise, structured bullet points or paragraphs, capturing all critical information while removing redundancy."
};

export async function generateResponse(mode: AppMode, input: string): Promise<string> {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const modelName = 'gemini-3-flash-preview';
  
  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: input,
      config: {
        systemInstruction: SYSTEM_INSTRUCTIONS[mode],
        temperature: mode === AppMode.TEXT_GEN ? 0.9 : 0.3, // Higher creativity for text gen, lower for QA/Summary
        topP: 0.95,
        topK: 40,
      },
    });

    if (!response.text) {
      throw new Error("No response generated from the model.");
    }

    return response.text;
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "An unexpected error occurred while calling the Gemini API.");
  }
}
