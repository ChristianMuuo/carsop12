
import { GoogleGenAI, Type, Chat, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

let chat: Chat | null = null;

const getChatInstance = () => {
  if (!chat) {
    chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: 'You are a helpful and friendly car sales assistant for Mahatma Agency. You are knowledgeable about all the cars we sell, including BMW, Mercedes, Audi, Porsche, and Range Rover. Be concise and helpful.',
      },
    });
  }
  return chat;
};

export const generateChatResponse = async (message: string): Promise<string> => {
  try {
    const chatInstance = getChatInstance();
    const response: GenerateContentResponse = await chatInstance.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Error in generateChatResponse:", error);
    return "Sorry, I'm having trouble connecting to my brain right now. Please try again later.";
  }
};

export const generateImage = async (prompt: string): Promise<string> => {
    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/jpeg',
              aspectRatio: '16:9',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
            return `data:image/jpeg;base64,${base64ImageBytes}`;
        }
        throw new Error("No image generated.");

    } catch (error) {
        console.error("Error generating image:", error);
        throw new Error("Failed to generate image. Please check the prompt and try again.");
    }
};


export const generateStoryboardPrompts = async (script: string): Promise<string[]> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Analyze the following script and break it down into a sequence of key visual scenes. For each scene, create a concise, descriptive prompt suitable for an AI image generator. The prompt should capture the main action, characters, setting, and mood. Return the response as a JSON array of strings.

            Script:
            ${script}
            `,
            config: {
              responseMimeType: "application/json",
              responseSchema: {
                 type: Type.OBJECT,
                 properties: {
                   prompts: {
                     type: Type.ARRAY,
                     items: {
                       type: Type.STRING,
                       description: 'A descriptive prompt for an AI image generator.'
                     }
                   }
                 }
               },
            },
         });

         const jsonStr = response.text.trim();
         const parsed = JSON.parse(jsonStr);
         if (parsed.prompts && Array.isArray(parsed.prompts)) {
            return parsed.prompts;
         }
         throw new Error("Invalid response format from AI for storyboard prompts.");

    } catch (error) {
        console.error("Error generating storyboard prompts:", error);
        throw new Error("Could not analyze the script. Please try again.");
    }
};