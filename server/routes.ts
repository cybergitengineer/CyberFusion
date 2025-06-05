import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { aiService } from "./ai";
import { z } from "zod";
import { insertSpaceSchema, insertBookingSchema, insertChatMessageSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);
  
  // WebSocket server for real-time features
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });
  
  // Store active WebSocket connections
  const activeConnections = new Set<WebSocket>();
  
  wss.on('connection', (ws) => {
    activeConnections.add(ws);
    
    ws.on('message', async (message) => {
      try {
        const data = JSON.parse(message.toString());
        
        if (data.type === 'subscribe') {
          // Handle subscription to real-time data
          ws.send(JSON.stringify({
            type: 'subscribed',
            data: { occupancy: await storage.getOccupancyData() }
          }));
        }
      } catch (error) {
        console.error('WebSocket message error:', error);
      }
    });
    
    ws.on('close', () => {
      activeConnections.delete(ws);
    });
    
    // Send initial occupancy data
    storage.getOccupancyData().then(data => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({
          type: 'occupancy_update',
          data
        }));
      }
    });
  });

  // Broadcast function for real-time updates
  const broadcast = (data: any) => {
    activeConnections.forEach(ws => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify(data));
      }
    });
  };

  // Spaces endpoints
  app.get("/api/spaces", async (req, res) => {
    try {
      const { type, search, capacity, maxPrice } = req.query;
      
      if (search) {
        const spaces = await storage.searchSpaces(search as string, {
          type,
          capacity: capacity ? parseInt(capacity as string) : undefined,
          maxPrice: maxPrice ? parseFloat(maxPrice as string) : undefined
        });
        res.json(spaces);
      } else {
        const spaces = await storage.getAllSpaces();
        res.json(spaces);
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch spaces" });
    }
  });

  app.get("/api/spaces/:id", async (req, res) => {
    try {
      const space = await storage.getSpace(parseInt(req.params.id));
      if (!space) {
        return res.status(404).json({ error: "Space not found" });
      }
      res.json(space);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch space" });
    }
  });

  app.post("/api/spaces", async (req, res) => {
    try {
      const spaceData = insertSpaceSchema.parse(req.body);
      const space = await storage.createSpace(spaceData);
      
      // Broadcast new space to connected clients
      broadcast({
        type: 'space_created',
        data: space
      });
      
      res.status(201).json(space);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid space data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create space" });
    }
  });

  // AI-powered search and recommendations
  app.post("/api/ai/search", async (req, res) => {
    try {
      const { query, teamSize, duration, purpose } = req.body;
      
      if (!query) {
        return res.status(400).json({ error: "Query is required" });
      }

      const spaces = await storage.getAllSpaces();
      const recommendations = await aiService.generateSpaceRecommendations(spaces, {
        query,
        teamSize,
        duration,
        purpose
      });

      // Map recommendations to actual spaces
      const recommendedSpaces = recommendations.map(rec => {
        const space = spaces.find(s => s.id === rec.spaceId);
        return space ? {
          ...space,
          recommendationScore: rec.score,
          recommendationReason: rec.reasoning
        } : null;
      }).filter(Boolean);

      res.json({
        query,
        recommendations: recommendedSpaces,
        aiInsights: recommendations
      });
    } catch (error) {
      console.error("AI search error:", error);
      res.status(500).json({ error: "AI search failed" });
    }
  });

  // Bookings
  app.post("/api/bookings", async (req, res) => {
    try {
      const bookingData = insertBookingSchema.parse(req.body);
      
      // Check availability
      const isAvailable = await storage.checkAvailability(
        bookingData.spaceId,
        new Date(bookingData.startTime),
        new Date(bookingData.endTime)
      );

      if (!isAvailable) {
        return res.status(409).json({ error: "Space is not available for the requested time" });
      }

      const booking = await storage.createBooking(bookingData);
      
      // Update occupancy and broadcast
      const occupancyData = await storage.getOccupancyData();
      broadcast({
        type: 'occupancy_update',
        data: occupancyData
      });

      res.status(201).json(booking);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid booking data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create booking" });
    }
  });

  app.get("/api/bookings/availability/:spaceId", async (req, res) => {
    try {
      const { spaceId } = req.params;
      const { startTime, endTime } = req.query;

      if (!startTime || !endTime) {
        return res.status(400).json({ error: "Start time and end time are required" });
      }

      const isAvailable = await storage.checkAvailability(
        parseInt(spaceId),
        new Date(startTime as string),
        new Date(endTime as string)
      );

      res.json({ available: isAvailable });
    } catch (error) {
      res.status(500).json({ error: "Failed to check availability" });
    }
  });

  // Analytics
  app.get("/api/analytics/summary", async (req, res) => {
    try {
      const summary = await storage.getAnalyticsSummary();
      
      // Generate AI predictions
      const analyticsData = await storage.getAnalytics();
      const occupancyData = await storage.getOccupancyData();
      const predictions = await aiService.generatePredictions(analyticsData, occupancyData);
      
      res.json({
        ...summary,
        aiPredictions: predictions
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch analytics summary" });
    }
  });

  app.get("/api/analytics/occupancy", async (req, res) => {
    try {
      const occupancyData = await storage.getOccupancyData();
      res.json(occupancyData);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch occupancy data" });
    }
  });

  // AI Chat
  app.post("/api/ai/chat", async (req, res) => {
    try {
      const { message, userId } = req.body;
      
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      // Get context for better responses
      const spaces = await storage.getAllSpaces();
      const context = {
        availableSpaces: spaces.length,
        spaceTypes: Array.from(new Set(spaces.map(s => s.type)))
      };

      const chatResponse = await aiService.processChatMessage(message, userId, context);
      
      // Save chat message
      const chatData = insertChatMessageSchema.parse({
        userId: userId || null,
        message,
        response: chatResponse.message,
        intent: chatResponse.intent,
        confidence: chatResponse.confidence.toString()
      });
      
      await storage.saveChatMessage(chatData);

      res.json(chatResponse);
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ error: "Chat processing failed" });
    }
  });

  app.get("/api/ai/chat/history", async (req, res) => {
    try {
      const { userId, limit } = req.query;
      const history = await storage.getChatHistory(
        userId ? parseInt(userId as string) : undefined,
        limit ? parseInt(limit as string) : undefined
      );
      res.json(history);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch chat history" });
    }
  });

  // Real-time occupancy updates (simulate periodic updates)
  setInterval(async () => {
    try {
      const occupancyData = await storage.getOccupancyData();
      broadcast({
        type: 'occupancy_update',
        data: occupancyData
      });
    } catch (error) {
      console.error("Failed to broadcast occupancy update:", error);
    }
  }, 30000); // Update every 30 seconds

  return httpServer;
}
