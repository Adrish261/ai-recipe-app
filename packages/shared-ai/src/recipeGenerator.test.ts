// tests for shared-ai package
import { generateRecipe, RecipePreferences } from '../src/index';

describe('generateRecipe', () => {
  it('should generate a recipe with valid ingredients', async () => {
    const ingredients = 'chicken, rice, broccoli';
    const preferences: RecipePreferences = {
      diet: 'non-vegetarian',
      spiceLevel: 'mild',
    };

    const result = await generateRecipe(ingredients, preferences);

    expect(typeof result).toBe('string');
    expect(result.length).toBeGreaterThan(0);
    expect(result).not.toContain('AI service is temporarily unavailable');
  });

  it('should throw error for empty ingredients', async () => {
    await expect(generateRecipe('')).rejects.toThrow('Ingredients must be a non-empty string');
  });

  it('should validate preferences', async () => {
    const invalidPreferences: RecipePreferences = {
      diet: 'invalid-diet' as any,
    };

    await expect(generateRecipe('chicken', invalidPreferences)).rejects.toThrow('Invalid diet');
  });
});