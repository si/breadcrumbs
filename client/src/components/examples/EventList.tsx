import EventList from '../EventList';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Mock data for demo
const mockEvents = [
  {
    id: "1",
    title: "Team standup meeting",
    source: "share",
    note: "Discussed sprint progress and blockers",
    start_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    end_at: new Date(Date.now() - 90 * 60 * 1000).toISOString(), // 1.5 hours ago
    duration_sec: 1800, // 30 minutes
    tags: "work,meeting",
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "2", 
    title: "Podcast: JavaScript Weekly",
    source: "spotify",
    note: "Episode about React 19 features",
    start_at: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
    end_at: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), // 3 hours ago
    duration_sec: 3600, // 60 minutes
    tags: "podcast,learning,javascript",
    created_at: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "3",
    title: "Code review session",
    source: "github", 
    note: null,
    start_at: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), // 6 hours ago
    end_at: new Date(Date.now() - 5.5 * 60 * 60 * 1000).toISOString(), // 5.5 hours ago
    duration_sec: 1800, // 30 minutes
    tags: "work,code",
    created_at: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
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

// Mock the query
mockQueryClient.setQueryData(["/api/events"], mockEvents);

export default function EventListExample() {
  return (
    <QueryClientProvider client={mockQueryClient}>
      <div className="p-6 bg-background min-h-screen">
        <EventList />
      </div>
    </QueryClientProvider>
  );
}