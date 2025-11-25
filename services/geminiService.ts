import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

let client: GoogleGenAI | null = null;

const getClient = () => {
  if (!client) {
    client = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return client;
};

export const sendMessageToAgent = async (message: string, history: {role: string, parts: {text: string}[]}[] = []) => {
  const ai = getClient();
  
  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7, // Balance between creative empathy and strict adherence
      },
      history: history // Pass existing chat history context
    });

    const result = await chat.sendMessage({
      message: message
    });

    return result.text;
  } catch (error) {
    console.error("Error communicating with Gemini Agent:", error);
    throw new Error("El agente no está disponible en este momento.");
  }
};
