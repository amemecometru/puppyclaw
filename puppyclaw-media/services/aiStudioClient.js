import { GoogleGenAI } from '@google/genai';

const genAI = new GoogleGenAI({ apiKey: "YOUR_AI_STUDIO_KEY" });

export async function getPuppyReaction(eventType, payload) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  
  const prompt = `Classify event ${eventType} with data ${JSON.stringify(payload)}. 
                  Return JSON: { "asset": "chew_bone" | "skeptical_spider", "puppy_move": "pounce" | "wag" }`;
                  
  const result = await model.generateContent(prompt);
  return JSON.parse(result.response.text());
}
