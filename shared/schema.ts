import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Event data model for TimeTrace PoC
export interface Event {
  id: string;
  title: string;
  source: string | null;
  note: string | null;
  start_at: string; // ISO string UTC
  end_at: string;   // ISO string UTC
  duration_sec: number;
  tags: string | null; // comma-separated
  created_at: string;
}

export const eventSchema = z.object({
  id: z.string(),
  title: z.string(),
  source: z.string().nullable(),
  note: z.string().nullable(),
  start_at: z.string(),
  end_at: z.string(),
  duration_sec: z.number(),
  tags: z.string().nullable(),
  created_at: z.string(),
});

export const insertEventSchema = z.object({
  title: z.string().min(1, "Title is required"),
  source: z.enum(["share", "spotify", "strava", "github", "gitlab", "netflix", "other"]).optional(),
  note: z.string().optional(),
  start_at: z.string(),
  end_at: z.string().optional(),
  duration_min: z.coerce.number().min(1, "Duration must be at least 1 minute").optional(),
  tags: z.string().optional(),
}).refine((data) => {
  return data.end_at || data.duration_min;
}, {
  message: "Either end_at or duration_min must be provided",
  path: ["end_at"]
}).refine((data) => {
  if (data.end_at && data.start_at) {
    return new Date(data.end_at) > new Date(data.start_at);
  }
  return true;
}, {
  message: "End time must be after start time",
  path: ["end_at"]
});

export type InsertEvent = z.infer<typeof insertEventSchema>;
export type SelectEvent = Event;
