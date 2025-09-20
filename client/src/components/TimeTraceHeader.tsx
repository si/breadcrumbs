import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Clock } from "lucide-react";

export default function TimeTraceHeader() {
  return (
    <div className="w-full max-w-4xl mx-auto mb-6">
      <Card>
        <CardContent className="pt-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Activity className="h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">TimeTrace PoC</h1>
            </div>
            <p className="text-muted-foreground mb-4">
              Quickly track your time with event logging, JSON feeds, and calendar export
            </p>
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <Badge variant="secondary" className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                Real-time tracking
              </Badge>
              <Badge variant="outline">JSON API</Badge>
              <Badge variant="outline">ICS Export</Badge>
              <Badge variant="outline">Mobile-friendly</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}