
import { GoogleGenAI, Type } from "@google/genai";
import { NewsArticle, GroundingSource } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTrendingNews = async (category?: string): Promise<{ articles: NewsArticle[], sources: GroundingSource[] }> => {
  const query = category 
    ? `Get the top 6 news headlines for the ${category} category for today.`
    : "Get the top 6 trending global news headlines for today.";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              summary: { type: Type.STRING },
              category: { type: Type.STRING },
              author: { type: Type.STRING },
              publishedAt: { type: Type.STRING },
              imageUrl: { type: Type.STRING, description: "A realistic placeholder image URL from Unsplash or Picsum" }
            },
            required: ["id", "title", "summary", "category", "author", "publishedAt"]
          }
        }
      }
    });

    const articles: NewsArticle[] = JSON.parse(response.text || "[]").map((a: any, index: number) => ({
      ...a,
      id: a.id || `gen-${index}`,
      content: a.summary + " (Generated content based on search results)",
      imageUrl: a.imageUrl || `https://picsum.photos/seed/${category || 'news'}-${index}/800/600`
    }));

    const sources: GroundingSource[] = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map((chunk: any) => chunk.web ? { title: chunk.web.title, uri: chunk.web.uri } : null)
      .filter(Boolean) || [];

    return { articles, sources };
  } catch (error) {
    console.error("Gemini News Error:", error);
    return { articles: [], sources: [] };
  }
};

export const getArticleDetails = async (id: string, title: string): Promise<NewsArticle | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide a detailed news article for this headline: "${title}". Make it about 500 words. Return as JSON.`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            title: { type: Type.STRING },
            summary: { type: Type.STRING },
            content: { type: Type.STRING },
            category: { type: Type.STRING },
            author: { type: Type.STRING },
            publishedAt: { type: Type.STRING },
            imageUrl: { type: Type.STRING }
          },
          required: ["title", "content", "summary", "author"]
        }
      }
    });

    const data = JSON.parse(response.text);
    return {
      ...data,
      id: id,
      imageUrl: data.imageUrl || `https://picsum.photos/seed/${id}/1200/600`
    };
  } catch (error) {
    console.error("Gemini Details Error:", error);
    return null;
  }
};
