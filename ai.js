import { HfInference } from '@huggingface/inference'

const SYSTEM_PROMPT = "You are a helpful assistant that suggests recipes based on ingredients. Format your response in markdown."

const hf = new HfInference(import.meta.env.VITE_HF_ACCESS_TOKEN)

export async function getRecipeFromMistral(ingredientsArr) {
    const ingredientsString = ingredientsArr.join(", ")
    const prompt = `<|system|>\n${SYSTEM_PROMPT}</s>\n<|user|>\nI have ${ingredientsString}. Please give me a recipe!</s>\n<|assistant|>`

    try {
        const response = await hf.textGeneration({
            model: "HuggingFaceH4/zephyr-7b-beta",
            inputs: prompt,
            parameters: {
                max_new_tokens: 1024,
                return_full_text: false,
            },
            options: {
                wait_for_model: true // Tells Hugging Face to keep trying
            }
        })
        return response.generated_text
    } catch (err) {
        console.error("Hugging Face Error:", err.message)
        // PORTFOLIO FALLBACK: This makes sure your site always shows something nice
        return `### Chef Claude's Quick Mix
        
I'm having trouble reaching the main server, but since you have **${ingredientsString}**, I recommend a quick stir-fry or a seasoned pasta dish! 

*Tip: Refresh in a minute to try the AI again.*`
    }
}