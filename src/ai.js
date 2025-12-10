import { GoogleGenAI } from "@google/genai";
// import "dotenv/config";

const ai = new GoogleGenAI({
    apiKey:import.meta.env.VITE_GEMINI_API_KEY,
    dangerouslyAllowBrowser:true,
});

const name = "Ehud"

export async function getrecipeFromGemini(ingredientsArr) {

    const ingredientsString=ingredientsArr.join(", ");
    const masterPrompt=`You are an assistant who receives a list of ingredients that the user has given and you suggest the recipe from the ingredients given.
    Format your response in markdown to make it easier to render to a web page`;
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
 
        contents: `I have ${ingredientsString}. suggest for me a recipe that I could make and add a fact about it!`,
        config:{
            systemInstruction: masterPrompt,
    }
  });
  return(response.text);
}

// await getrecipeFromGemini();