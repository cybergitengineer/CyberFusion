import { pgTable, text, serial, integer, boolean, timestamp, decimal, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("user"), // user, admin
  preferences: jsonb("preferences"), // AI learning data
  createdAt: timestamp("created_at").defaultNow(),
});

export const spaces = pgTable("spaces", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  type: text("type").notNull(), // conference, focus-pod, open-space, vr-room
  capacity: integer("capacity").notNull(),
  hourlyRate: decimal("hourly_rate", { precision: 10, scale: 2 }).notNull(),
  amenities: jsonb("amenities").notNull(), // array of amenities
  location: text("location").notNull(),
  imageUrl: text("image_url").notNull(),
  rating: decimal("rating", { precision: 3, scale: 2 }).default("0"),
  isAvailable: boolean("is_available").default(true),
  aiScore: decimal("ai_score", { precision: 5, scale: 2 }).default("0"), // AI recommendation score
  features: jsonb("features").notNull(), // tech features, accessibility, etc.
  createdAt: timestamp("created_at").defaultNow(),
});

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  spaceId: integer("space_id").notNull(),
  startTime: timestamp("start_time").notNull(),
  endTime: timestamp("end_time").notNull(),
  totalCost: decimal("total_cost", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull().default("confirmed"), // confirmed, cancelled, completed
  purpose: text("purpose"), // meeting type for AI learning
  attendeeCount: integer("attendee_count"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const analytics = pgTable("analytics", {
  id: serial("id").primaryKey(),
  spaceId: integer("space_id").notNull(),
  date: timestamp("date").notNull(),
  occupancyRate: decimal("occupancy_rate", { precision: 5, scale: 2 }).notNull(),
  revenue: decimal("revenue", { precision: 10, scale: 2 }).notNull(),
  bookingCount: integer("booking_count").notNull(),
  avgDuration: decimal("avg_duration", { precision: 10, scale: 2 }), // in hours
  peakHours: jsonb("peak_hours"), // array of peak hour data
});

export const aiRecommendations = pgTable("ai_recommendations", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  spaceId: integer("space_id").notNull(),
  score: decimal("score", { precision: 5, scale: 2 }).notNull(),
  reasoning: text("reasoning").notNull(),
  factors: jsonb("factors"), // what factors influenced the recommendation
  createdAt: timestamp("created_at").defaultNow(),
});

export const chatMessages = pgTable("chat_messages", {
  id: serial("id").primaryKey(),
  userId: integer("user_id"),
  message: text("message").notNull(),
  response: text("response").notNull(),
  intent: text("intent"), // booking, search, info, etc.
  confidence: decimal("confidence", { precision: 5, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertSpaceSchema = createInsertSchema(spaces).omit({
  id: true,
  createdAt: true,
  rating: true,
  aiScore: true,
});

export const insertBookingSchema = createInsertSchema(bookings).omit({
  id: true,
  createdAt: true,
});

export const insertAnalyticsSchema = createInsertSchema(analytics).omit({
  id: true,
});

export const insertAiRecommendationSchema = createInsertSchema(aiRecommendations).omit({
  id: true,
  createdAt: true,
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({
  id: true,
  createdAt: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertSpace = z.infer<typeof insertSpaceSchema>;
export type Space = typeof spaces.$inferSelect;

export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type Booking = typeof bookings.$inferSelect;

export type InsertAnalytics = z.infer<typeof insertAnalyticsSchema>;
export type Analytics = typeof analytics.$inferSelect;

export type InsertAiRecommendation = z.infer<typeof insertAiRecommendationSchema>;
export type AiRecommendation = typeof aiRecommendations.$inferSelect;

export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;
export type ChatMessage = typeof chatMessages.$inferSelect;

// Additional types for API responses
export type SpaceWithRecommendation = Space & {
  recommendationScore?: number;
  recommendationReason?: string;
};

export type AnalyticsSummary = {
  totalSpaces: number;
  totalBookings: number;
  totalRevenue: number;
  averageOccupancy: number;
  peakHours: { hour: number; occupancy: number }[];
  predictions: {
    nextPeakTime: string;
    expectedOccupancy: number;
    confidence: number;
  };
};

export type OccupancyData = {
  spaceType: string;
  current: number;
  capacity: number;
  percentage: number;
};
