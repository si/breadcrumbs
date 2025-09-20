import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertEventSchema, type InsertEvent } from "@shared/schema";
import { generateICSCalendar, sanitizeText } from "./lib/timeUtils";

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check endpoint
  app.get("/api/healthz", (req, res) => {
    res.json({ status: "ok" });
  });

  // Create a new event
  app.post("/api/events", async (req, res) => {
    try {
      // Validate request body
      const validatedData = insertEventSchema.parse(req.body);
      
      // Sanitize text inputs
      const sanitizedEvent: InsertEvent = {
        ...validatedData,
        title: sanitizeText(validatedData.title),
        note: validatedData.note ? sanitizeText(validatedData.note) : undefined,
        tags: validatedData.tags ? sanitizeText(validatedData.tags) : undefined,
      };
      
      // Create event in storage
      const event = await storage.createEvent(sanitizedEvent);
      
      res.status(201).json(event);
    } catch (error) {
      console.error("Error creating event:", error);
      res.status(422).json({ 
        error: "Invalid event data", 
        details: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  });

  // Get latest events
  app.get("/api/events", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 50;
      const events = await storage.getLatestEvents(Math.min(limit, 200)); // Cap at 200
      res.json(events);
    } catch (error) {
      console.error("Error fetching events:", error);
      res.status(500).json({ error: "Failed to fetch events" });
    }
  });

  // JSON feed endpoint
  app.get("/api/feed", async (req, res) => {
    try {
      const events = await storage.getLatestEvents(100);
      
      // Parse tags to arrays for JSON feed
      const feedEvents = events.map(event => ({
        ...event,
        tags: event.tags ? event.tags.split(",") : []
      }));
      
      res.json(feedEvents);
    } catch (error) {
      console.error("Error generating feed:", error);
      res.status(500).json({ error: "Failed to generate feed" });
    }
  });

  // ICS calendar export
  app.get("/api/calendar.ics", async (req, res) => {
    try {
      const events = await storage.getLatestEvents(200);
      const icsContent = generateICSCalendar(events);
      
      res.setHeader("Content-Type", "text/calendar; charset=utf-8");
      res.setHeader("Content-Disposition", "attachment; filename=timetrace-events.ics");
      res.send(icsContent);
    } catch (error) {
      console.error("Error generating ICS calendar:", error);
      res.status(500).json({ error: "Failed to generate calendar" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
