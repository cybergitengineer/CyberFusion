import { 
  users, spaces, bookings, analytics, aiRecommendations, chatMessages,
  type User, type InsertUser, type Space, type InsertSpace, 
  type Booking, type InsertBooking, type Analytics, type InsertAnalytics,
  type AiRecommendation, type InsertAiRecommendation,
  type ChatMessage, type InsertChatMessage,
  type SpaceWithRecommendation, type AnalyticsSummary, type OccupancyData
} from "@shared/schema";

export interface IStorage {
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserPreferences(userId: number, preferences: any): Promise<void>;

  // Spaces
  getAllSpaces(): Promise<Space[]>;
  getSpace(id: number): Promise<Space | undefined>;
  getSpacesByType(type: string): Promise<Space[]>;
  searchSpaces(query: string, filters?: any): Promise<Space[]>;
  createSpace(space: InsertSpace): Promise<Space>;
  updateSpaceRating(spaceId: number, rating: number): Promise<void>;
  updateSpaceAvailability(spaceId: number, available: boolean): Promise<void>;

  // Bookings
  createBooking(booking: InsertBooking): Promise<Booking>;
  getUserBookings(userId: number): Promise<Booking[]>;
  getSpaceBookings(spaceId: number, date?: Date): Promise<Booking[]>;
  checkAvailability(spaceId: number, startTime: Date, endTime: Date): Promise<boolean>;
  cancelBooking(bookingId: number): Promise<void>;

  // Analytics
  getAnalytics(spaceId?: number, startDate?: Date, endDate?: Date): Promise<Analytics[]>;
  createAnalytics(analytics: InsertAnalytics): Promise<Analytics>;
  getAnalyticsSummary(): Promise<AnalyticsSummary>;
  getOccupancyData(): Promise<OccupancyData[]>;

  // AI Recommendations
  getRecommendations(userId: number): Promise<AiRecommendation[]>;
  createRecommendation(recommendation: InsertAiRecommendation): Promise<AiRecommendation>;
  getRecommendedSpaces(userId: number): Promise<SpaceWithRecommendation[]>;

  // Chat
  getChatHistory(userId?: number, limit?: number): Promise<ChatMessage[]>;
  saveChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User> = new Map();
  private spaces: Map<number, Space> = new Map();
  private bookings: Map<number, Booking> = new Map();
  private analytics: Map<number, Analytics> = new Map();
  private recommendations: Map<number, AiRecommendation> = new Map();
  private chatMessages: Map<number, ChatMessage> = new Map();
  
  private currentUserId = 1;
  private currentSpaceId = 1;
  private currentBookingId = 1;
  private currentAnalyticsId = 1;
  private currentRecommendationId = 1;
  private currentChatId = 1;

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Initialize with modern workspace spaces
    const sampleSpaces: InsertSpace[] = [
      {
        name: "Innovation Lab",
        description: "Cutting-edge collaborative space with smart technology and flexible layouts",
        type: "innovation-lab",
        capacity: 12,
        hourlyRate: "85.00",
        amenities: ["smart-whiteboard", "4k-displays", "wireless-presentation", "adjustable-furniture"],
        location: "Tech Hub, Floor 5",
        imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        isAvailable: true,
        features: ["voice-control", "smart-lighting", "climate-control", "noise-cancellation"]
      },
      {
        name: "Executive Boardroom",
        description: "Premium meeting space for high-level discussions with luxury amenities",
        type: "boardroom",
        capacity: 16,
        hourlyRate: "150.00",
        amenities: ["leather-seating", "premium-av", "catering-service", "private-entrance"],
        location: "Executive Floor, Building A",
        imageUrl: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        isAvailable: true,
        features: ["executive-amenities", "privacy-glass", "premium-finishes", "vip-service"]
      },
      {
        name: "Creative Studio",
        description: "Open creative space with artistic tools and inspirational environment",
        type: "creative-space",
        capacity: 20,
        hourlyRate: "65.00",
        amenities: ["design-tools", "brainstorming-walls", "flexible-seating", "inspiration-boards"],
        location: "Creative Wing, Building B",
        imageUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        isAvailable: true,
        features: ["open-layout", "natural-light", "artistic-supplies", "collaboration-zones"]
      },
      {
        name: "Focus Pod Alpha",
        description: "Individual focus space with noise cancellation and productivity tools",
        type: "focus-pod",
        capacity: 1,
        hourlyRate: "35.00",
        amenities: ["noise-cancellation", "productivity-apps", "wellness-monitoring", "ambient-lighting"],
        location: "Quiet Zone, Floor 3",
        imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        isAvailable: true,
        features: ["soundproof", "air-purification", "circadian-lighting", "ergonomic-design"]
      },
      {
        name: "VR Experience Room",
        description: "Immersive virtual reality space for meetings and presentations",
        type: "vr-room",
        capacity: 8,
        hourlyRate: "120.00",
        amenities: ["vr-headsets", "haptic-feedback", "spatial-audio", "motion-tracking"],
        location: "Tech Center, Floor 4",
        imageUrl: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        isAvailable: true,
        features: ["vr-ready", "360-cameras", "immersive-displays", "gesture-control"]
      },
      {
        name: "Training Center Pro",
        description: "Professional training facility with modern learning technologies",
        type: "training-room",
        capacity: 25,
        hourlyRate: "95.00",
        amenities: ["presentation-tech", "interactive-displays", "recording-capability", "breakout-areas"],
        location: "Education Wing, Building C",
        imageUrl: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        isAvailable: true,
        features: ["learning-management", "digital-whiteboard", "video-conferencing", "modular-layout"]
      }
    ];

    sampleSpaces.forEach(space => {
      this.createSpace(space);
    });

    // Initialize analytics data
    const today = new Date();
    const analyticsData: InsertAnalytics[] = [
      {
        spaceId: 1,
        date: today,
        occupancyRate: "85.50",
        revenue: "960.00",
        bookingCount: 8,
        avgDuration: "2.5",
        peakHours: [{ hour: 14, occupancy: 95 }, { hour: 15, occupancy: 90 }]
      },
      {
        spaceId: 2,
        date: today,
        occupancyRate: "65.25",
        revenue: "680.00",
        bookingCount: 8,
        avgDuration: "3.0",
        peakHours: [{ hour: 10, occupancy: 80 }, { hour: 16, occupancy: 85 }]
      }
    ];

    analyticsData.forEach(data => {
      this.createAnalytics(data);
    });
  }

  // Users
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { 
      ...insertUser, 
      id,
      role: insertUser.role || "user",
      preferences: insertUser.preferences || null,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async updateUserPreferences(userId: number, preferences: any): Promise<void> {
    const user = this.users.get(userId);
    if (user) {
      user.preferences = preferences;
      this.users.set(userId, user);
    }
  }

  // Spaces
  async getAllSpaces(): Promise<Space[]> {
    return Array.from(this.spaces.values());
  }

  async getSpace(id: number): Promise<Space | undefined> {
    return this.spaces.get(id);
  }

  async getSpacesByType(type: string): Promise<Space[]> {
    return Array.from(this.spaces.values()).filter(space => space.type === type);
  }

  async searchSpaces(query: string, filters?: any): Promise<Space[]> {
    let spaces = Array.from(this.spaces.values());
    
    if (query) {
      const lowerQuery = query.toLowerCase();
      spaces = spaces.filter(space => 
        space.name.toLowerCase().includes(lowerQuery) ||
        space.description.toLowerCase().includes(lowerQuery) ||
        space.type.toLowerCase().includes(lowerQuery)
      );
    }

    if (filters?.type) {
      spaces = spaces.filter(space => space.type === filters.type);
    }

    if (filters?.capacity) {
      spaces = spaces.filter(space => space.capacity >= filters.capacity);
    }

    if (filters?.maxPrice) {
      spaces = spaces.filter(space => parseFloat(space.hourlyRate) <= filters.maxPrice);
    }

    return spaces;
  }

  async createSpace(insertSpace: InsertSpace): Promise<Space> {
    const id = this.currentSpaceId++;
    const space: Space = { 
      ...insertSpace, 
      id,
      rating: "4.8",
      aiScore: "92.5",
      isAvailable: insertSpace.isAvailable !== undefined ? insertSpace.isAvailable : true,
      createdAt: new Date()
    };
    this.spaces.set(id, space);
    return space;
  }

  async updateSpaceRating(spaceId: number, rating: number): Promise<void> {
    const space = this.spaces.get(spaceId);
    if (space) {
      space.rating = rating.toString();
      this.spaces.set(spaceId, space);
    }
  }

  async updateSpaceAvailability(spaceId: number, available: boolean): Promise<void> {
    const space = this.spaces.get(spaceId);
    if (space) {
      space.isAvailable = available;
      this.spaces.set(spaceId, space);
    }
  }

  // Bookings
  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const id = this.currentBookingId++;
    const booking: Booking = { 
      ...insertBooking, 
      id,
      status: insertBooking.status || "confirmed",
      purpose: insertBooking.purpose || null,
      attendeeCount: insertBooking.attendeeCount || null,
      createdAt: new Date()
    };
    this.bookings.set(id, booking);
    return booking;
  }

  async getUserBookings(userId: number): Promise<Booking[]> {
    return Array.from(this.bookings.values()).filter(booking => booking.userId === userId);
  }

  async getSpaceBookings(spaceId: number, date?: Date): Promise<Booking[]> {
    let bookings = Array.from(this.bookings.values()).filter(booking => booking.spaceId === spaceId);
    
    if (date) {
      const dateStr = date.toDateString();
      bookings = bookings.filter(booking => 
        booking.startTime.toDateString() === dateStr
      );
    }
    
    return bookings;
  }

  async checkAvailability(spaceId: number, startTime: Date, endTime: Date): Promise<boolean> {
    const bookings = await this.getSpaceBookings(spaceId);
    
    return !bookings.some(booking => 
      booking.status === 'confirmed' && (
        (startTime >= booking.startTime && startTime < booking.endTime) ||
        (endTime > booking.startTime && endTime <= booking.endTime) ||
        (startTime <= booking.startTime && endTime >= booking.endTime)
      )
    );
  }

  async cancelBooking(bookingId: number): Promise<void> {
    const booking = this.bookings.get(bookingId);
    if (booking) {
      booking.status = 'cancelled';
      this.bookings.set(bookingId, booking);
    }
  }

  // Analytics
  async getAnalytics(spaceId?: number, startDate?: Date, endDate?: Date): Promise<Analytics[]> {
    let analytics = Array.from(this.analytics.values());
    
    if (spaceId) {
      analytics = analytics.filter(a => a.spaceId === spaceId);
    }
    
    if (startDate && endDate) {
      analytics = analytics.filter(a => a.date >= startDate && a.date <= endDate);
    }
    
    return analytics;
  }

  async createAnalytics(insertAnalytics: InsertAnalytics): Promise<Analytics> {
    const id = this.currentAnalyticsId++;
    const analytics: Analytics = { 
      ...insertAnalytics, 
      id,
      avgDuration: insertAnalytics.avgDuration || null,
      peakHours: insertAnalytics.peakHours || null
    };
    this.analytics.set(id, analytics);
    return analytics;
  }

  async getAnalyticsSummary(): Promise<AnalyticsSummary> {
    const spaces = await this.getAllSpaces();
    const bookings = Array.from(this.bookings.values());
    const analytics = Array.from(this.analytics.values());
    
    const totalRevenue = analytics.reduce((sum, a) => sum + parseFloat(a.revenue), 0);
    const avgOccupancy = analytics.length > 0 
      ? analytics.reduce((sum, a) => sum + parseFloat(a.occupancyRate), 0) / analytics.length 
      : 0;

    return {
      totalSpaces: spaces.length,
      totalBookings: bookings.length,
      totalRevenue,
      averageOccupancy: avgOccupancy,
      peakHours: [
        { hour: 14, occupancy: 95 },
        { hour: 15, occupancy: 90 },
        { hour: 10, occupancy: 85 }
      ],
      predictions: {
        nextPeakTime: "2:30 PM - 4:00 PM",
        expectedOccupancy: 92,
        confidence: 96
      }
    };
  }

  async getOccupancyData(): Promise<OccupancyData[]> {
    const spaces = await this.getAllSpaces();
    const spaceTypes = ['conference', 'focus-pod', 'open-space', 'vr-room'];
    
    return spaceTypes.map(type => {
      const typeSpaces = spaces.filter(s => s.type === type);
      const totalCapacity = typeSpaces.reduce((sum, s) => sum + s.capacity, 0);
      const occupied = Math.floor(totalCapacity * (0.4 + Math.random() * 0.5)); // Simulate occupancy
      
      return {
        spaceType: type,
        current: occupied,
        capacity: totalCapacity,
        percentage: totalCapacity > 0 ? Math.round((occupied / totalCapacity) * 100) : 0
      };
    });
  }

  // AI Recommendations
  async getRecommendations(userId: number): Promise<AiRecommendation[]> {
    return Array.from(this.recommendations.values()).filter(r => r.userId === userId);
  }

  async createRecommendation(insertRecommendation: InsertAiRecommendation): Promise<AiRecommendation> {
    const id = this.currentRecommendationId++;
    const recommendation: AiRecommendation = { 
      ...insertRecommendation, 
      id,
      factors: insertRecommendation.factors || [],
      createdAt: new Date()
    };
    this.recommendations.set(id, recommendation);
    return recommendation;
  }

  async getRecommendedSpaces(userId: number): Promise<SpaceWithRecommendation[]> {
    const recommendations = await this.getRecommendations(userId);
    const spaces = await this.getAllSpaces();
    
    return spaces.map(space => {
      const rec = recommendations.find(r => r.spaceId === space.id);
      return {
        ...space,
        recommendationScore: rec ? parseFloat(rec.score) : undefined,
        recommendationReason: rec?.reasoning
      };
    }).sort((a, b) => (b.recommendationScore || 0) - (a.recommendationScore || 0));
  }

  // Chat
  async getChatHistory(userId?: number, limit = 50): Promise<ChatMessage[]> {
    let messages = Array.from(this.chatMessages.values());
    
    if (userId) {
      messages = messages.filter(m => m.userId === userId);
    }
    
    return messages
      .sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0))
      .slice(0, limit);
  }

  async saveChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = this.currentChatId++;
    const message: ChatMessage = { 
      ...insertMessage, 
      id,
      userId: insertMessage.userId || null,
      intent: insertMessage.intent || null,
      confidence: insertMessage.confidence || null,
      createdAt: new Date()
    };
    this.chatMessages.set(id, message);
    return message;
  }
}

export const storage = new MemStorage();
