"use server";

import { runAI } from "@/lib/aiClient";
import { buildPrompt } from "../prompts/recipe";
import type { RecipePreferences } from "../prompts/recipe";

export async function generateRecipe(
  ingredients: string,
  preferences: RecipePreferences
): Promise<string> {
  // ✅ Guard: prevent empty or invalid input
  if (!ingredients || !ingredients.trim()) {
    return "⚠️ Please provide ingredients.";
  }

  try {
    const response = await runAI({
      model: "groq", // ensure this is valid
      prompt: buildPrompt(ingredients, preferences),
    });

    // ✅ Normalize outputs
    if (typeof response === "string") {
      return response;
    }

    if (response && typeof response === "object") {
      // Handle common patterns like { output: "..." }
      if ("output" in response && typeof response.output === "string") {
        return response.output;
      }
      return JSON.stringify(response, null, 2);
    }

    return "⚠️ AI returned an empty response.";
  } catch (error) {
    console.error(
      "generateRecipe error:",
      error instanceof Error ? error.message : error
    );
    return "⚠️ Failed to generate recipe. Please try again.";
  }
}
