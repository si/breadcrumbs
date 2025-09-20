import { type Event, type InsertEvent } from "@shared/schema";
import { randomUUID } from "crypto";
import Database from "better-sqlite3";
import { existsSync, mkdirSync } from "fs";
import { join } from "path";

// Storage interface for TimeTrace PoC events
export interface IStorage {
  getEvent(id: string): Promise<Event | undefined>;
  getAllEvents(): Promise<Event[]>;
  getLatestEvents(limit: number): Promise<Event[]>;
  createEvent(event: InsertEvent): Promise<Event>;
}

export class SqliteStorage implements IStorage {
  private db: Database.Database;

  constructor(dbPath?: string) {
    // Ensure data directory exists
    const dataDir = join(process.cwd(), "data");
    if (!existsSync(dataDir)) {
      mkdirSync(dataDir, { recursive: true });
    }
    
    // Initialize SQLite database
    const defaultPath = join(dataDir, "events.db");
    this.db = new Database(dbPath || defaultPath);
    
    // Create events table if it doesn't exist
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS events (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        source TEXT,
        note TEXT,
        start_at TEXT NOT NULL,
        end_at TEXT NOT NULL,
        duration_sec INTEGER NOT NULL,
        tags TEXT,
        created_at TEXT NOT NULL
      )
    `);
    
    // Create index on start_at for better query performance
    this.db.exec(`
      CREATE INDEX IF NOT EXISTS idx_events_start_at ON events(start_at DESC)
    `);
  }

  async getEvent(id: string): Promise<Event | undefined> {
    const stmt = this.db.prepare("SELECT * FROM events WHERE id = ?");
    const row = stmt.get(id) as Event | undefined;
    return row;
  }

  async getAllEvents(): Promise<Event[]> {
    const stmt = this.db.prepare("SELECT * FROM events ORDER BY start_at DESC");
    const rows = stmt.all() as Event[];
    return rows;
  }

  async getLatestEvents(limit: number): Promise<Event[]> {
    const stmt = this.db.prepare("SELECT * FROM events ORDER BY start_at DESC LIMIT ?");
    const rows = stmt.all(limit) as Event[];
    return rows;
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
    
    // Insert into SQLite database
    const stmt = this.db.prepare(`
      INSERT INTO events (id, title, source, note, start_at, end_at, duration_sec, tags, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    
    stmt.run(
      event.id,
      event.title,
      event.source,
      event.note,
      event.start_at,
      event.end_at,
      event.duration_sec,
      event.tags,
      event.created_at
    );
    
    return event;
  }
}

export const storage = new SqliteStorage();
