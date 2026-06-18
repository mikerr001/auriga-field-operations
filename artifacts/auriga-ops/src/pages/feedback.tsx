import { useListFeedback } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function Feedback() {
  const { data: feedback, isLoading } = useListFeedback();

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Feedback</h1>
          <p className="text-muted-foreground mt-1">Qualitative reports from the field.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add Feedback
        </Button>
      </div>

      <Card className="bg-card">
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 space-y-4">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
            </div>
          ) : (
            <div className="divide-y divide-border">
              {feedback?.map(fb => (
                <div key={fb.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
                  <div>
                    <div className="font-medium text-sm flex items-center gap-2">
                      <Badge variant="secondary">{fb.category}</Badge>
                      <span className="text-muted-foreground">{fb.source}</span>
                    </div>
                    <div className="text-base mt-2">
                      {fb.content}
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-4">
                    <Badge variant="outline">{fb.status}</Badge>
                  </div>
                </div>
              ))}
              {(!feedback || feedback.length === 0) && (
                <div className="p-6 text-center text-muted-foreground">No feedback found.</div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
