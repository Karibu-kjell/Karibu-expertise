
import { GoogleGenAI, Type } from "@google/genai";
import { Material, SiteAnalysis } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateReuseIdeas = async (materials: Material[]): Promise<SiteAnalysis> => {
  const materialList = materials.map(m => `${m.quantity} of ${m.name} (${m.condition} condition)`).join(', ');

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `As an architectural strategist for Karibu Architecture, analyze this site inventory. 
    Our baseline for circularity is 27% reuse. 
    Provide a circular strategy focused on high-end architectural valorization for the project "example MAUR".
    
    Inventory: ${materialList}
    
    The report MUST include these specific numbers:
    - Reuse in Situ: 27%
    - Volume maintained: 54%
    - Reuse ex-situ: 37%
    - CO2 reduction: 12%
    - Waste cost reduction: 42%
    
    Return a JSON response following the schema.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          projectTitle: { type: Type.STRING },
          reuseInSitu: { type: Type.STRING },
          volumeMaintained: { type: Type.STRING },
          reuseExSitu: { type: Type.STRING },
          co2Reduction: { type: Type.STRING },
          wasteCostReduction: { type: Type.STRING },
          ideas: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                difficulty: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
                estimatedCostSaving: { type: Type.STRING },
                benefit: { type: Type.STRING }
              },
              required: ["title", "description", "difficulty", "estimatedCostSaving", "benefit"]
            }
          }
        },
        required: ["projectTitle", "reuseInSitu", "volumeMaintained", "reuseExSitu", "co2Reduction", "wasteCostReduction", "ideas"]
      }
    }
  });

  return JSON.parse(response.text || '{}') as SiteAnalysis;
};
