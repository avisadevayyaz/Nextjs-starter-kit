"use client";

import { useRouter } from "next/navigation";
import { Home, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CardDescription,
  CardContent,
  CardHeader,
  CardTitle,
  Card,
} from "@/components/ui/card";

export default function NotFound(): React.ReactElement {
  const router = useRouter();

  const handleReload = (): void => {
    window.location.reload();
  };

  const handleGoHome = (): void => {
    router.push("/");
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-2xl">Page Not Found</CardTitle>
          <CardDescription>
            The page you're looking for doesn't exist or has been moved.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button onClick={handleGoHome} className="flex-1">
              <Home className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
            <Button onClick={handleReload} variant="outline" className="flex-1">
              <RefreshCw className="mr-2 h-4 w-4" />
              Reload Page
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
