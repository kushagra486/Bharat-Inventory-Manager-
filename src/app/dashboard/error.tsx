"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-1 items-center justify-center py-16">
      <Card className="w-full max-w-md border-destructive/40">
        <CardContent className="flex flex-col items-center gap-3 px-6 py-8 text-center">
          <AlertTriangle className="size-8 text-destructive" />
          <div>
            <div className="text-base font-medium">Something went wrong</div>
            <p className="mt-1 text-sm text-muted-foreground">
              {error.message || "Couldn't load this page. Please try again."}
            </p>
          </div>
          <Button onClick={reset}>Try again</Button>
        </CardContent>
      </Card>
    </div>
  );
}
