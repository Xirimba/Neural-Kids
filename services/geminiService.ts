import { GoogleGenAI, Type } from "@google/genai";
import { AssessmentInput, AssessmentResult, AssessmentStatus } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeAssessment = async (input: AssessmentInput): Promise<AssessmentResult> => {
  const model = "gemini-2.5-flash";

  const prompt = `
    Atue como um especialista em neurodesenvolvimento infantil (fonoaudiologia e psicologia).
    Analise os seguintes dados de uma criança de ${input.childAgeMonths} meses.
    
    Dados:
    - Vocabulário (palavras faladas): ${input.vocabularyList}
    - Habilidades Motoras Orofaciais (Booleanos): ${JSON.stringify(input.motorSkills)}
    - Checklist Cognitivo/Social (Booleanos): ${JSON.stringify(input.cognitionChecklist)}
    - Notas observacionais: ${input.notes}

    Com base nos marcos de desenvolvimento esperados para esta idade exata, forneça uma análise estruturada.
    Calcule um "Percentual de Desvio" estimado onde 0 é exatamente na média, valores negativos indicam atraso (ex: -20 significa 20% abaixo do esperado) e positivos indicam avanço.
    Classifique o status.
  `;

  try {
    const response = await genAI.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            status: {
              type: Type.STRING,
              enum: [
                AssessmentStatus.NORMAL,
                AssessmentStatus.WARNING,
                AssessmentStatus.ALERT
              ]
            },
            deviationPercent: {
              type: Type.NUMBER,
              description: "Estimated deviation percentage from age norm. Negative for delay, positive for advanced."
            },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            improvements: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            summary: {
              type: Type.STRING,
              description: "A concise clinical summary for the parents/professionals."
            }
          },
          required: ["status", "deviationPercent", "strengths", "improvements", "summary"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const analysis = JSON.parse(text);

    return {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      ...analysis
    };

  } catch (error) {
    console.error("Error analyzing assessment:", error);
    // Fallback mock response in case of API error or key missing
    return {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      status: AssessmentStatus.WARNING,
      deviationPercent: -15,
      strengths: ["Dados insuficientes para análise completa (Erro API)"],
      improvements: ["Verifique a conexão ou tente novamente"],
      summary: "Não foi possível realizar a análise automática via IA no momento. Por favor, verifique sua chave de API."
    };
  }
};

export const generateRecommendation = async (area: string, age: number): Promise<string> => {
    try {
        const response = await genAI.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Sugira uma atividade prática e lúdica de 15 minutos para estimular ${area} em uma criança de ${age} meses. Responda em português, em um parágrafo curto.`,
        });
        return response.text || "Pratique leitura de livros coloridos.";
    } catch (e) {
        return "Converse com a criança descrevendo o que você está fazendo.";
    }
}
