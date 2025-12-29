
import { GoogleGenAI } from "@google/genai";

export class GeminiAssistant {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async askQuestion(question: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: question,
        config: {
          systemInstruction: `You are the friendly AI assistant for "Hen Mother Cookhouse", a creative breakfast and lunch restaurant with locations in Johns Creek and Alpharetta, GA. 
          Use the following info:
          - Locations: Johns Creek (Jones Bridge Rd) and Alpharetta (S Main St).
          - Hours: Closed Mon. Tue-Fri 7-2, Sat-Sun 7:30-2:30 (JC) or 7:30-3 (AL).
          - Key items: Cinnamon buns, Brioche French Toast, Quiche, Burgers.
          - Policies: No reservations, complete parties only, first-come first-served.
          - Vibe: Warm, Southern hospitality, quirky, farm-inspired.
          Be helpful and concise. If you don't know something, tell them to call the restaurant.`
        }
      });
      return response.text;
    } catch (error) {
      console.error("Gemini Error:", error);
      return "I'm having a little trouble connecting to the kitchen. Please try again or call us!";
    }
  }
}
