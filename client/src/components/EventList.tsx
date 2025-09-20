import { useQuery } from "@tanstack/react-query";
import { type SelectEvent } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, Clock, ExternalLink, FileText } from "lucide-react";
import { format } from "date-fns";

interface EventListProps {
  limit?: number;
}

export default function EventList({ limit = 50 }: EventListProps) {
  const { data: events, isLoading, error } = useQuery({
    queryKey: ["/api/events"],
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  if (isLoading) {
    return (
      <Card data-testid="card-event-list-loading">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Recent Events
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
              <Skeleton className="h-3 w-1/4" />
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card data-testid="card-event-list-error">
        <CardContent className="pt-6">
          <div className="text-center text-muted-foreground">
            <FileText className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>Unable to load events</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const displayEvents = (events as SelectEvent[])?.slice(0, limit) || [];

  return (
    <Card data-testid="card-event-list">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Recent Events ({displayEvents.length})
        </CardTitle>
        <div className="flex items-center gap-2">
          <a
            href="/api/feed"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1"
            data-testid="link-json-feed"
          >
            <ExternalLink className="h-3 w-3" />
            JSON Feed
          </a>
          <span className="text-muted-foreground">•</span>
          <a
            href="/api/calendar.ics"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1"
            data-testid="link-ics-calendar"
          >
            <ExternalLink className="h-3 w-3" />
            ICS Calendar
          </a>
        </div>
      </CardHeader>
      <CardContent>
        {displayEvents.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground" data-testid="text-no-events">
            <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>No events yet</p>
            <p className="text-sm">Add your first event above to get started</p>
          </div>
        ) : (
          <div className="space-y-3">
            {displayEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface EventCardProps {
  event: SelectEvent;
}

function EventCard({ event }: EventCardProps) {
  const startTime = new Date(event.start_at);
  const endTime = new Date(event.end_at);
  const duration = Math.round(event.duration_sec / 60); // Convert to minutes

  const formatTime = (date: Date) => {
    return format(date, "MMM d, h:mm a");
  };

  const tags = event.tags ? event.tags.split(",").filter(Boolean) : [];

  return (
    <div 
      className="border rounded-md p-3 hover-elevate"
      data-testid={`card-event-${event.id}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-foreground mb-1" data-testid={`text-title-${event.id}`}>
            {event.title}
          </h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <Clock className="h-3 w-3" />
            <span data-testid={`text-time-${event.id}`}>
              {formatTime(startTime)} - {formatTime(endTime)}
            </span>
            <span className="text-xs">({duration}m)</span>
          </div>
          {event.note && (
            <p className="text-sm text-muted-foreground mb-2" data-testid={`text-note-${event.id}`}>
              {event.note}
            </p>
          )}
          <div className="flex items-center gap-2 flex-wrap">
            {event.source && (
              <Badge variant="secondary" className="text-xs" data-testid={`badge-source-${event.id}`}>
                {event.source}
              </Badge>
            )}
            {tags.map((tag, index) => (
              <Badge 
                key={index} 
                variant="outline" 
                className="text-xs"
                data-testid={`badge-tag-${event.id}-${index}`}
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}