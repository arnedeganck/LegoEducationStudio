import { GoogleGenAI } from "@google/genai";
import { Workshop } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getWorkshopRecommendation = async (
  query: string,
  availableWorkshops: Workshop[]
): Promise<string> => {
  try {
    const workshopContext = availableWorkshops
      .map((w) => `- ${w.title} (Doelgroep: ${w.targetGroups.join(', ')}): ${w.description}`)
      .join('\n');

    const prompt = `
      Je bent de "Bouwmeester", een enthousiaste en speelse educatieve gids voor de LEDO Education Studio (onderdeel van Richtpunt).
      Een leerkracht stelt de volgende vraag: "${query}"

      Hier zijn onze workshops:
      ${workshopContext}

      Geef een enthousiast advies (max 80 woorden). Gebruik af en toe een LEGO-metafoor (zoals "bouwstenen", "klikken", "fundering"). 
      Wees behulpzaam maar speels. Spreek de leerkracht aan met 'je'.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Oeps, er mist een blokje in mijn geheugen. Probeer het later nog eens!";
  } catch (error) {
    console.error("Fout bij Gemini request:", error);
    return "Mijn verbinding is even uit elkaar gevallen. Probeer het later opnieuw.";
  }
};