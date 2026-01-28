
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { CustomSettings } from "../types";

const MODEL_NAME = 'gemini-2.5-flash-image';

export const generateReunifiedImage = async (
  childPhotoBase64: string,
  adultPhotoBase64: string,
  settings: CustomSettings
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  // Remove data URL prefix if present
  const cleanChildBase64 = childPhotoBase64.split(',')[1] || childPhotoBase64;
  const cleanAdultBase64 = adultPhotoBase64.split(',')[1] || adultPhotoBase64;

  // Map settings to descriptive prompt fragments
  const hugDescription = settings.hugIntensity > 70 
    ? "a very tight, emotional, and deeply heartwarming embrace" 
    : settings.hugIntensity > 30 
      ? "a warm and protective hug" 
      : "a gentle and soft touch/embrace";

  const lightDescription = settings.lightingSoftness > 70
    ? "extremely soft, diffused, and ethereal lighting"
    : settings.lightingSoftness > 30
      ? "natural and soft studio lighting"
      : "bright, crisp, and high-contrast studio lighting";

  const blurDescription = settings.blurLevel > 50
    ? "a very shallow depth of field with a soft-focus dreamy effect around the subjects"
    : "a clean focus on the subjects";

  const prompt = `
    Generate a high-quality, professional, and emotionally resonant studio portrait.
    The image should show the adult person from the 'Adult Photo' interacting with the young child from the 'Child Photo'.
    
    CRITICAL INSTRUCTIONS:
    1. THE ADULT: Use the facial features and physical characteristics of the person in the provided adult photo.
    2. THE CHILD: Use the facial features and physical characteristics of the child in the provided child photo.
    3. INTERACTION: The adult should be ${hugDescription}. They should be at the child's level. Both should look happy and connected.
    4. COMPOSITION: A medium shot showing both versions of the person interacting naturally.
    5. BACKGROUND: Replace all existing backgrounds with a perfectly smooth, pure white studio background.
    6. LIGHTING: Use ${lightDescription} that creates beautiful highlights.
    7. ATMOSPHERE: Apply ${blurDescription}.
    8. STYLE: Real-life photograph, not an illustration. Preserve the likeness of the person at both ages.
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: cleanChildBase64,
            },
          },
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: cleanAdultBase64,
            },
          },
          { text: prompt },
        ],
      },
    });

    if (!response.candidates?.[0]?.content?.parts) {
      throw new Error("No output generated from AI.");
    }

    const imagePart = response.candidates[0].content.parts.find(p => p.inlineData);
    
    if (imagePart?.inlineData?.data) {
      return `data:image/png;base64,${imagePart.inlineData.data}`;
    } else {
      throw new Error("The AI did not return an image part.");
    }
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to generate image.");
  }
};
