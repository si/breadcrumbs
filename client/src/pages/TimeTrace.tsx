import { useState } from "react";
import EventForm from "@/components/EventForm";
import EventList from "@/components/EventList";
import TimeTraceHeader from "@/components/TimeTraceHeader";

export default function TimeTrace() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleEventAdded = () => {
    // Force refresh the event list when a new event is added
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <TimeTraceHeader />
        
        <div className="space-y-6">
          <EventForm onEventAdded={handleEventAdded} />
          <EventList key={refreshKey} />
        </div>
        
        <footer className="mt-12 pt-6 border-t border-border">
          <div className="text-center text-sm text-muted-foreground">
            <p>TimeTrace PoC - Event tracking made simple</p>
            <div className="mt-2 space-x-4">
              <a 
                href="/api/feed" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
                data-testid="link-footer-json"
              >
                JSON Feed
              </a>
              <span>•</span>
              <a 
                href="/api/calendar.ics" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
                data-testid="link-footer-calendar"
              >
                ICS Calendar
              </a>
              <span>•</span>
              <a 
                href="/api/healthz" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
                data-testid="link-footer-health"
              >
                Health Check
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}