import TimeTrace from '../TimeTrace';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Mock data for demo
const mockEvents = [
  {
    id: "1",
    title: "Morning standup",
    source: "share",
    note: "Discussed today's priorities and blockers",
    start_at: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    end_at: new Date(Date.now() - 2.5 * 60 * 60 * 1000).toISOString(),
    duration_sec: 1800,
    tags: "work,meeting,team",
    created_at: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "2",
    title: "Deep work: React component refactoring",
    source: "github",
    note: "Refactored the user dashboard components for better performance",
    start_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    end_at: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    duration_sec: 3600,
    tags: "work,coding,react",
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  }
];

const mockQueryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      gcTime: 0,
    },
  },
});

// Mock successful API responses
mockQueryClient.setQueryData(["/api/events"], mockEvents);

export default function TimeTraceExample() {
  return (
    <QueryClientProvider client={mockQueryClient}>
      <TimeTrace />
    </QueryClientProvider>
  );
}