import { apiRequest } from "./queryClient";

export interface AISearchRequest {
  query: string;
  teamSize?: number;
  duration?: number;
  purpose?: string;
}

export interface AISearchResponse {
  query: string;
  recommendations: any[];
  aiInsights: any[];
}

export interface ChatRequest {
  message: string;
  userId?: number;
}

export interface ChatResponse {
  message: string;
  intent: string;
  confidence: number;
  actions?: any[];
  spaceRecommendations?: number[];
}

export class AIClient {
  async searchSpaces(request: AISearchRequest): Promise<AISearchResponse> {
    const response = await apiRequest('POST', '/api/ai/search', request);
    return response.json();
  }

  async sendChatMessage(request: ChatRequest): Promise<ChatResponse> {
    const response = await apiRequest('POST', '/api/ai/chat', request);
    return response.json();
  }

  async getChatHistory(userId?: number, limit?: number): Promise<any[]> {
    const params = new URLSearchParams();
    if (userId) params.append('userId', userId.toString());
    if (limit) params.append('limit', limit.toString());
    
    const response = await apiRequest('GET', `/api/ai/chat/history?${params}`);
    return response.json();
  }

  async getRecommendations(userId: number): Promise<any[]> {
    const response = await apiRequest('GET', `/api/ai/recommendations/${userId}`);
    return response.json();
  }
}

export const aiClient = new AIClient();
