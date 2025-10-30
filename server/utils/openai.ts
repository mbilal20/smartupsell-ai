import OpenAI from "openai";
import type { ShopifyProduct } from "@shared/schema";

// This is using OpenAI's API with your own API key (blueprint: javascript_openai)
// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user

// Initialize OpenAI client only if API key is available
const openai = process.env.OPENAI_API_KEY 
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

if (!openai) {
  console.warn("⚠️  OpenAI API key not configured. AI generation will be disabled.");
  console.warn("   Add OPENAI_API_KEY to environment variables to enable AI features.");
}

export interface GenerateUpsellOptions {
  product: ShopifyProduct;
  storeName: string;
  relatedProducts?: ShopifyProduct[];
}

export async function generateUpsellSuggestions(
  options: GenerateUpsellOptions
): Promise<string[]> {
  // Check if OpenAI is available
  if (!openai) {
    throw new Error("OpenAI API key not configured. Add OPENAI_API_KEY to environment variables.");
  }
  
  const { product, storeName, relatedProducts = [] } = options;
  
  // Build context for AI
  const productContext = `
Product: ${product.title}
${product.description ? `Description: ${product.description}` : ''}
${product.vendor ? `Brand: ${product.vendor}` : ''}
${product.product_type ? `Category: ${product.product_type}` : ''}
${product.variants?.[0]?.price ? `Price: $${product.variants[0].price}` : ''}
`.trim();

  const relatedContext = relatedProducts.length > 0
    ? `\n\nRelated products available: ${relatedProducts.map(p => p.title).join(', ')}`
    : '';

  const prompt = `You are an expert e-commerce copywriter for ${storeName}. Generate 5-6 short, compelling upsell suggestions for this product that would appear under the "Add to Cart" button.

${productContext}${relatedContext}

Requirements:
- Each suggestion should be 1-2 sentences maximum
- Focus on benefits, urgency, social proof, or complementary products
- Be natural and conversational, not salesy
- Avoid repetition across suggestions
- Make them specific to this product
- Keep each under 25 words
- Do NOT include product links or prices in the text

Return ONLY a JSON object in this exact format:
{
  "suggestions": ["suggestion 1", "suggestion 2", "suggestion 3", "suggestion 4", "suggestion 5"]
}`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are an expert e-commerce copywriter specializing in conversion-optimized upsell copy. Always respond with valid JSON.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 1024,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    if (!result.suggestions || !Array.isArray(result.suggestions)) {
      throw new Error("Invalid response format from AI");
    }

    // Post-process: sanitize and filter
    const sanitized = result.suggestions
      .map((s: string) => sanitizeText(s))
      .filter((s: string) => s.length > 0 && s.length < 150)
      .slice(0, 6);

    if (sanitized.length < 3) {
      throw new Error("Insufficient valid suggestions generated");
    }

    return sanitized;
  } catch (error) {
    console.error("Error generating upsell suggestions:", error);
    throw new Error(`Failed to generate upsell suggestions: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Sanitize text to remove profanity and unwanted content
function sanitizeText(text: string): string {
  // Basic sanitization
  text = text.trim();
  
  // Remove any HTML tags
  text = text.replace(/<[^>]*>/g, '');
  
  // Remove excessive punctuation
  text = text.replace(/[!]{2,}/g, '!');
  text = text.replace(/[?]{2,}/g, '?');
  
  // Basic profanity filter (expand as needed)
  const profanityList = ['damn', 'hell', 'crap', 'shit', 'fuck', 'ass'];
  const lowerText = text.toLowerCase();
  
  for (const word of profanityList) {
    if (lowerText.includes(word)) {
      return ''; // Filter out this suggestion
    }
  }
  
  return text;
}

// Check if AI generation is available (API key present)
export function isAIAvailable(): boolean {
  return openai !== null;
}
