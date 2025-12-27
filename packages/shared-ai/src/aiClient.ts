// aiClient.ts - Enterprise-grade AI client with proper error handling and types

interface AIConfig {
  groqApiKey?: string;
  geminiApiKey?: string;
}

interface AIRequest {
  prompt: string;
  model?: 'groq' | 'gemini';
  maxRetries?: number;
  timeout?: number;
}

interface AIResponse {
  success: boolean;
  content: string;
  error?: string;
  model?: string;
  duration?: number;
}

// Get config from environment
function getConfig(): AIConfig {
  // In Node.js environment
  if (typeof process !== 'undefined' && process.env) {
    return {
      groqApiKey: process.env.GROQ_API_KEY,
      geminiApiKey: process.env.GEMINI_API_KEY,
    };
  }
  // In browser environment, keys should be injected securely
  return {};
}

export async function runAI(request: AIRequest): Promise<string> {
  const { prompt, model = 'groq', maxRetries = 3, timeout = 30000 } = request;

  if (!prompt?.trim()) {
    throw new Error('Prompt is required and cannot be empty');
  }

  const config = getConfig();

  // Try primary model first
  try {
    if (model === 'groq') {
      const result = await runGroq(prompt, config, maxRetries, timeout);
      if (result.success) return result.content;
    } else if (model === 'gemini') {
      const result = await runGemini(prompt, config, maxRetries, timeout);
      if (result.success) return result.content;
    }
  } catch (error) {
    console.warn(`Primary model ${model} failed:`, error);
  }

  // Fallback to other model
  try {
    const fallbackModel = model === 'groq' ? 'gemini' : 'groq';
    if (fallbackModel === 'groq') {
      const result = await runGroq(prompt, config, maxRetries, timeout);
      if (result.success) return result.content;
    } else {
      const result = await runGemini(prompt, config, maxRetries, timeout);
      if (result.success) return result.content;
    }
  } catch (error) {
    console.error(`Fallback model failed:`, error);
  }

  return 'AI service is temporarily unavailable. Please try again later.';
}

async function runGroq(
  prompt: string,
  config: AIConfig,
  maxRetries: number,
  timeout: number
): Promise<AIResponse> {
  const startTime = Date.now();

  if (!config.groqApiKey) {
    return {
      success: false,
      content: '',
      error: 'Groq API key not configured',
    };
  }

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeout);

      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${config.groqApiKey}`,
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 2000,
          temperature: 0.7,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        if (response.status === 429 && attempt < maxRetries) {
          // Rate limited, wait and retry
          await new Promise(resolve => setTimeout(resolve, 2000 * (attempt + 1)));
          continue;
        }
        return {
          success: false,
          content: '',
          error: `Groq API error: ${response.status} ${response.statusText}`,
        };
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;

      if (!content) {
        return {
          success: false,
          content: '',
          error: 'No content in Groq response',
        };
      }

      return {
        success: true,
        content: content.trim(),
        model: 'groq',
        duration: Date.now() - startTime,
      };
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        return {
          success: false,
          content: '',
          error: 'Request timeout',
        };
      }

      if (attempt === maxRetries) {
        return {
          success: false,
          content: '',
          error: `Groq request failed: ${error instanceof Error ? error.message : String(error)}`,
        };
      }

      // Wait before retry
      await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)));
    }
  }

  return {
    success: false,
    content: '',
    error: 'Max retries exceeded for Groq',
  };
}

async function runGemini(
  prompt: string,
  config: AIConfig,
  maxRetries: number,
  timeout: number
): Promise<AIResponse> {
  const startTime = Date.now();

  if (!config.geminiApiKey) {
    return {
      success: false,
      content: '',
      error: 'Gemini API key not configured',
    };
  }

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeout);

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${config.geminiApiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              maxOutputTokens: 2000,
              temperature: 0.7,
            },
          }),
          signal: controller.signal,
        }
      );

      clearTimeout(timeoutId);

      if (!response.ok) {
        if (response.status === 429 && attempt < maxRetries) {
          await new Promise(resolve => setTimeout(resolve, 2000 * (attempt + 1)));
          continue;
        }
        return {
          success: false,
          content: '',
          error: `Gemini API error: ${response.status} ${response.statusText}`,
        };
      }

      const data = await response.json();
      const content = data.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!content) {
        return {
          success: false,
          content: '',
          error: 'No content in Gemini response',
        };
      }

      return {
        success: true,
        content: content.trim(),
        model: 'gemini',
        duration: Date.now() - startTime,
      };
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        return {
          success: false,
          content: '',
          error: 'Request timeout',
        };
      }

      if (attempt === maxRetries) {
        return {
          success: false,
          content: '',
          error: `Gemini request failed: ${error instanceof Error ? error.message : String(error)}`,
        };
      }

      // Wait before retry
      await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)));
    }
  }

  return {
    success: false,
    content: '',
    error: 'Max retries exceeded for Gemini',
  };
}

