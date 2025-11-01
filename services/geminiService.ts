import { GoogleGenAI } from "@google/genai";
import type { Park } from '../types';
import { translations } from '../translations';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getChatbotResponse = async (userInput: string, parkContext: Park): Promise<string> => {
    if (!process.env.API_KEY) {
        return "I'm currently offline. Please try again later when an API key is configured.";
    }
    
    // Get translations for both languages to create a fully bilingual context for the AI
    const enT = translations.en;
    const knT = translations.kn;
    const parkId = parkContext.id;

    // The system instruction template is now unified and bilingual
    const systemInstructionTemplate = enT.geminiSystemInstruction;

    // Fix: The translation object type includes properties that are string arrays,
    // which causes TypeScript to infer the type of dynamically accessed properties as `string | string[]`.
    // We cast to `string` because we know these specific dynamic keys will always resolve to string values,
    // satisfying the `replace` method's signature.
    const systemInstruction = systemInstructionTemplate
        // English replacements
        .replace(/{parkNameEn}/g, enT[`${parkId}Name` as keyof typeof enT] as string)
        .replace('{parkDescriptionEn}', enT[`${parkId}Description` as keyof typeof enT] as string)
        .replace('{parkTimingsEn}', enT[`${parkId}Timings` as keyof typeof enT] as string)
        .replace('{bestTimeToVisitEn}', enT[`${parkId}BestTimeToVisit` as keyof typeof enT] as string)
        .replace('{faunaEn}', enT[`${parkId}Fauna` as keyof typeof enT] as string)
        .replace('{howToReachEn}', enT[`${parkId}HowToReach` as keyof typeof enT] as string)
        .replace('{parkHistoryEn}', enT[`${parkId}History` as keyof typeof enT] as string)
        .replace('{parkConservationEn}', enT[`${parkId}Conservation` as keyof typeof enT] as string)
        // Kannada replacements
        .replace(/{parkNameKn}/g, knT[`${parkId}Name` as keyof typeof knT] as string)
        .replace('{parkDescriptionKn}', knT[`${parkId}Description` as keyof typeof knT] as string)
        .replace('{parkTimingsKn}', knT[`${parkId}Timings` as keyof typeof knT] as string)
        .replace('{bestTimeToVisitKn}', knT[`${parkId}BestTimeToVisit` as keyof typeof knT] as string)
        .replace('{faunaKn}', knT[`${parkId}Fauna` as keyof typeof knT] as string)
        .replace('{howToReachKn}', knT[`${parkId}HowToReach` as keyof typeof knT] as string)
        .replace('{parkHistoryKn}', knT[`${parkId}History` as keyof typeof knT] as string)
        .replace('{parkConservationKn}', knT[`${parkId}Conservation` as keyof typeof knT] as string);

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: userInput,
            config: {
                systemInstruction: systemInstruction,
            },
        });
        return response.text;
    } catch (error) {
        console.error("Error fetching response from Gemini API:", error);
        return "Sorry, I'm having trouble connecting to my knowledge base right now. Please try again later.";
    }
};