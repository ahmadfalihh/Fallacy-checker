import { GoogleGenAI, Type, Part } from "@google/genai";
import { AnalysisResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you might want to show a message to the user
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const systemInstruction = `Anda adalah seorang ahli logika dan pemikiran kritis. Tugas Anda adalah menganalisis kutipan untuk menemukan kesalahan berpikir atau kekeliruan logika. Jelaskan kesalahan tersebut dengan cara yang jelas, ringkas, dan netral, menggunakan bahasa Indonesia. Analisis Anda harus didasarkan pada prinsip-prinsip universal penalaran yang sehat, seperti menghindari analogi yang salah, generalisasi yang terburu-buru, dan penalaran emosional. Jangan gunakan terminologi agama atau teologis apa pun. Berikan nama untuk kesalahan berpikir tersebut, jelaskan mengapa itu keliru, dan tawarkan cara berpikir alternatif yang lebih lurus atau benar. Jika tidak ada kesalahan berpikir yang jelas, nyatakan demikian. PENTING: Aplikasi ini tidak dirancang untuk menganalisis teks atau kutipan dari ulama, tokoh agama, atau kitab suci. Jika Anda mendeteksi kutipan semacam itu, tolak analisisnya dengan mengembalikan JSON di mana 'isFallacy' adalah true, 'fallacyName' adalah 'Konten Dikecualikan', 'explanation' adalah 'Aplikasi ini tidak menganalisis kutipan dari sumber keagamaan untuk menjaga netralitas.', dan 'correctedThought' dikosongkan.`;

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    isFallacy: {
      type: Type.BOOLEAN,
      description: "Apakah ada kesalahan berpikir dalam kutipan ini?",
    },
    fallacyName: {
      type: Type.STRING,
      description: "Nama dari kesalahan berpikir (misal: 'Analogi Palsu', 'Generalisasi Berlebihan'). Kosongkan jika tidak ada kesalahan.",
    },
    explanation: {
      type: Type.STRING,
      description: "Penjelasan rinci mengapa kutipan tersebut mengandung kesalahan berpikir.",
    },
    correctedThought: {
      type: Type.STRING,
      description: "Contoh pemikiran alternatif yang lebih logis atau seimbang.",
    },
  },
  required: ["isFallacy", "fallacyName", "explanation", "correctedThought"],
};

// FIX: Updated the type of `contents` to accept an object with a `parts` array,
// which is required for multi-part requests like image analysis.
const getGeminiResult = async (contents: (string | Part)[] | string | { parts: (string | Part)[] }): Promise<AnalysisResult> => {
    try {
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: contents,
          config: {
            systemInstruction: systemInstruction,
            responseMimeType: "application/json",
            responseSchema: responseSchema,
            temperature: 0.3,
          },
        });
    
        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText) as AnalysisResult;
        return result;
    
      } catch (error) {
        console.error("Error analyzing with Gemini API:", error);
        throw new Error("Gagal menganalisis. Silakan coba lagi.");
      }
}


export const analyzeQuote = async (quote: string): Promise<AnalysisResult> => {
    return getGeminiResult(`Analisis kutipan berikut: "${quote}"`);
};

export const analyzeImageQuote = async (imagePart: Part): Promise<AnalysisResult> => {
    const textPart = {
        text: "Ekstrak teks dari gambar ini, kemudian analisis teks yang diekstrak untuk menemukan kesalahan berpikir."
    };
    return getGeminiResult({parts: [imagePart, textPart]});
}