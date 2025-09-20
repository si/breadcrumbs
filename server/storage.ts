import { type Event, type InsertEvent } from "@shared/schema";
import { randomUUID } from "crypto";

// Storage interface for TimeTrace PoC events
export interface IStorage {
  getEvent(id: string): Promise<Event | undefined>;
  getAllEvents(): Promise<Event[]>;
  getLatestEvents(limit: number): Promise<Event[]>;
  createEvent(event: InsertEvent): Promise<Event>;
}

export class MemStorage implements IStorage {
  private events: Map<string, Event>;

  constructor() {
    this.events = new Map();
  }

  async getEvent(id: string): Promise<Event | undefined> {
    return this.events.get(id);
  }

  async getAllEvents(): Promise<Event[]> {
    return Array.from(this.events.values()).sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }

  async getLatestEvents(limit: number): Promise<Event[]> {
    const allEvents = await this.getAllEvents();
    return allEvents.slice(0, limit);
  }

  async createEvent(insertEvent: InsertEvent): Promise<Event> {
    const id = randomUUID();
    const now = new Date().toISOString();
    
    // Convert datetime-local to UTC and calculate duration
    const startAt = new Date(insertEvent.start_at).toISOString();
    let endAt: string;
    
    if (insertEvent.end_at) {
      endAt = new Date(insertEvent.end_at).toISOString();
    } else if (insertEvent.duration_min) {
      const endDate = new Date(insertEvent.start_at);
      endDate.setMinutes(endDate.getMinutes() + insertEvent.duration_min);
      endAt = endDate.toISOString();
    } else {
      throw new Error("Either end_at or duration_min must be provided");
    }
    
    const durationSec = Math.floor(
      (new Date(endAt).getTime() - new Date(startAt).getTime()) / 1000
    );
    
    // Normalize tags: comma-separated, trimmed, lower-case
    const normalizedTags = insertEvent.tags
      ? insertEvent.tags
          .split(",")
          .map(tag => tag.trim().toLowerCase())
          .filter(tag => tag.length > 0)
          .join(",")
      : null;
    
    const event: Event = {
      id,
      title: insertEvent.title,
      source: insertEvent.source || null,
      note: insertEvent.note || null,
      start_at: startAt,
      end_at: endAt,
      duration_sec: durationSec,
      tags: normalizedTags,
      created_at: now,
    };
    
    this.events.set(id, event);
    return event;
  }
}

export const storage = new MemStorage();
