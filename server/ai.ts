import OpenAI from "openai";
import type { Space, SpaceWithRecommendation, InsertAiRecommendation } from "@shared/schema";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key",
});

export interface AISearchRequest {
  query: string;
  userPreferences?: any;
  pastBookings?: any[];
  teamSize?: number;
  duration?: number;
  purpose?: string;
}

export interface AIRecommendation {
  spaceId: number;
  score: number;
  reasoning: string;
  factors: string[];
}

export interface ChatResponse {
  message: string;
  intent: string;
  confidence: number;
  actions?: any[];
  spaceRecommendations?: number[];
}

export interface PredictionData {
  nextPeakTime: string;
  expectedOccupancy: number;
  confidence: number;
  recommendations: string[];
}

export class AIService {
  
  async generateSpaceRecommendations(
    spaces: Space[],
    request: AISearchRequest
  ): Promise<AIRecommendation[]> {
    try {
      const prompt = `Analyze these workspace options and provide intelligent recommendations:

Query: "${request.query}"
Team Size: ${request.teamSize || 'Not specified'}
Duration: ${request.duration || 'Not specified'} hours
Purpose: ${request.purpose || 'Not specified'}

Available Spaces:
${spaces.map(space => `
- ${space.name} (${space.type})
  Capacity: ${space.capacity}
  Rate: $${space.hourlyRate}/hour
  Description: ${space.description}
  Amenities: ${JSON.stringify(space.amenities)}
  Features: ${JSON.stringify(space.features)}
`).join('\n')}

Provide recommendations in JSON format with:
- spaceId (number)
- score (0-100)
- reasoning (detailed explanation)
- factors (array of key decision factors)

Return top 3 recommendations.`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are an AI workspace consultant. Analyze user needs and match them with optimal spaces based on capacity, amenities, features, and cost-effectiveness. Consider user preferences, team dynamics, and meeting purposes. Respond with valid JSON only."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        temperature: 0.7,
        max_tokens: 1000
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      
      if (result.recommendations && Array.isArray(result.recommendations)) {
        return result.recommendations.map((rec: any) => ({
          spaceId: rec.spaceId,
          score: Math.min(100, Math.max(0, rec.score || 0)),
          reasoning: rec.reasoning || "AI recommendation based on your requirements",
          factors: Array.isArray(rec.factors) ? rec.factors : ["capacity match", "amenities", "cost efficiency"]
        }));
      }

      return [];
    } catch (error) {
      console.error("AI recommendation error:", error);
      // Fallback to simple matching
      return this.getFallbackRecommendations(spaces, request);
    }
  }

  async processChatMessage(
    message: string,
    userId?: number,
    context?: any
  ): Promise<ChatResponse> {
    try {
      const prompt = `User message: "${message}"

Context: ${JSON.stringify(context || {})}

Analyze this message and respond as a helpful AI workspace assistant. Determine:
1. Intent (booking, search, info, pricing, availability, cancel, etc.)
2. Confidence level (0-100)
3. Appropriate response
4. Any recommended actions
5. Space recommendations if applicable

Respond in JSON format with:
- message (helpful response)
- intent (detected intent)
- confidence (0-100)
- actions (array of suggested actions)
- spaceRecommendations (array of space IDs if relevant)`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are CybeBot, an AI assistant for CybeRooms workspace booking platform. You help users find spaces, make bookings, answer questions, and provide recommendations. Be helpful, concise, and friendly. Always aim to understand user intent and provide actionable responses."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        temperature: 0.7,
        max_tokens: 500
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      
      return {
        message: result.message || "I'm here to help you find the perfect workspace. What do you need?",
        intent: result.intent || "general",
        confidence: Math.min(100, Math.max(0, result.confidence || 80)),
        actions: result.actions || [],
        spaceRecommendations: result.spaceRecommendations || []
      };
    } catch (error) {
      console.error("Chat processing error:", error);
      return {
        message: "I'm here to help you with workspace bookings. Could you please rephrase your request?",
        intent: "general",
        confidence: 50,
        actions: []
      };
    }
  }

  async generatePredictions(
    analyticsData: any[],
    currentOccupancy: any[]
  ): Promise<PredictionData> {
    try {
      const prompt = `Analyze this workspace data and provide predictive insights:

Current Occupancy:
${JSON.stringify(currentOccupancy)}

Historical Analytics:
${JSON.stringify(analyticsData.slice(0, 10))} // Last 10 records

Generate predictions for:
1. Next peak usage time
2. Expected occupancy percentage
3. Confidence level
4. Optimization recommendations

Respond in JSON format.`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are an AI analytics expert specializing in workspace utilization patterns. Analyze occupancy data and provide accurate predictions with actionable insights for space optimization."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        temperature: 0.3,
        max_tokens: 400
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      
      return {
        nextPeakTime: result.nextPeakTime || "2:30 PM - 4:00 PM",
        expectedOccupancy: Math.min(100, Math.max(0, result.expectedOccupancy || 85)),
        confidence: Math.min(100, Math.max(0, result.confidence || 90)),
        recommendations: result.recommendations || ["Monitor peak hours for pricing optimization"]
      };
    } catch (error) {
      console.error("Prediction error:", error);
      return {
        nextPeakTime: "2:30 PM - 4:00 PM",
        expectedOccupancy: 85,
        confidence: 75,
        recommendations: ["Monitor usage patterns for optimization opportunities"]
      };
    }
  }

  async optimizePricing(
    space: Space,
    demandData: any,
    competitorPricing?: number[]
  ): Promise<{ suggestedPrice: number; reasoning: string; confidence: number }> {
    try {
      const prompt = `Analyze pricing optimization for this workspace:

Space: ${space.name}
Current Rate: $${space.hourlyRate}/hour
Capacity: ${space.capacity}
Type: ${space.type}
Current Rating: ${space.rating}

Demand Data: ${JSON.stringify(demandData)}
Competitor Pricing: ${competitorPricing ? JSON.stringify(competitorPricing) : 'Not available'}

Provide pricing recommendation with reasoning and confidence level.`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are a pricing optimization AI. Analyze demand patterns, space characteristics, and market data to suggest optimal pricing strategies that maximize revenue while maintaining high utilization."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        temperature: 0.3
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      
      return {
        suggestedPrice: result.suggestedPrice || parseFloat(space.hourlyRate),
        reasoning: result.reasoning || "Pricing maintained based on current market conditions",
        confidence: Math.min(100, Math.max(0, result.confidence || 75))
      };
    } catch (error) {
      console.error("Pricing optimization error:", error);
      return {
        suggestedPrice: parseFloat(space.hourlyRate),
        reasoning: "Unable to optimize pricing at this time",
        confidence: 50
      };
    }
  }

  private getFallbackRecommendations(spaces: Space[], request: AISearchRequest): AIRecommendation[] {
    return spaces
      .filter(space => {
        if (request.teamSize && space.capacity < request.teamSize) return false;
        return space.isAvailable;
      })
      .slice(0, 3)
      .map((space, index) => ({
        spaceId: space.id,
        score: 90 - (index * 10),
        reasoning: `Recommended based on capacity and availability`,
        factors: ["capacity match", "availability", "rating"]
      }));
  }
}

export const aiService = new AIService();
