# AI Recipe App - Copilot Instructions

## Architecture Overview
- **Monorepo**: Web (Next.js) and mobile (Flutter) apps share `packages/shared-ai` for AI logic
- **AI Fallback**: Groq primary, Gemini backup with retry logic and timeouts
- **Data Flow**: Client → Server Action → AI Client → Cache → Response
- **Output Format**: AI responses must be strict JSON (title, ingredients[], steps[], tips[])

## Key Patterns
- **Caching**: In-memory Map with JSON-keyed cache for identical requests
- **Error Handling**: Graceful degradation, user-friendly messages, console logging
- **Preferences**: Typed interface in `apps/web/app/prompts/recipe.ts` for diet/spice/cuisine
- **Prompt Building**: Dynamic prompts incorporating user preferences and ingredient validation

## Developer Workflows
- **Setup**: `cd apps/web && npm i` then `cd ../mobile && flutter pub get`
- **Environment**: Set `GROQ_API_KEY` and `GEMINI_API_KEY` in `apps/web/.env.local`
- **Run Web**: `cd apps/web && npm run dev` (localhost:3000)
- **Run Mobile**: `cd apps/mobile && flutter run` (choose device)
- **Build Shared**: `cd packages/shared-ai && npm run build` (TypeScript compilation)

## Code Conventions
- **TypeScript Strict**: Full type safety, no `any`, explicit interfaces
- **Server Actions**: Use `"use server"` for API-like functions in Next.js
- **Imports**: Relative paths within apps, absolute from shared packages
- **Validation**: Server-side input sanitization, AI response parsing
- **Styling**: Tailwind classes in web, Material Design in mobile

## Key Files
- `apps/web/app/lib/aiClient.ts`: Dual AI provider implementation with fallback
- `apps/web/app/actions/generateRecipe.ts`: Main recipe generation with caching
- `apps/web/app/prompts/recipe.ts`: Preference types and prompt templates
- `packages/shared-ai/src/recipeGenerator.ts`: Shared recipe logic (duplicated?)

## Common Tasks
- **Add Preference**: Update `RecipePreferences` interface, add to prompt builder
- **New AI Provider**: Implement in `aiClient.ts` following Groq/Gemini pattern
- **Cache Tuning**: Adjust TTL or eviction in `generateRecipe.ts`
- **Mobile Integration**: Call web API from Flutter using `http` package