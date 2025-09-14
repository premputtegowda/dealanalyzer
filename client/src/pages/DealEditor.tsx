import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import PropertyDetailsForm from "@/components/PropertyDetailsForm";
import { Card, CardContent } from "@/components/ui/card";
import { type Deal } from "@shared/schema";

export default function DealEditor() {
  const { id: dealId } = useParams<{ id: string }>();

  const {
    data: deal,
    isLoading,
    error,
  } = useQuery<Deal>({
    queryKey: ['/api/deals', dealId],
    enabled: !!dealId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="flex flex-col items-center justify-center p-8 space-y-4">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <p className="text-muted-foreground">Loading deal...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center space-y-4">
            <h2 className="text-lg font-semibold text-destructive">Error Loading Deal</h2>
            <p className="text-muted-foreground">
              {error instanceof Error ? error.message : "Failed to load deal"}
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!deal) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center space-y-4">
            <h2 className="text-lg font-semibold">Deal Not Found</h2>
            <p className="text-muted-foreground">
              The deal you're looking for doesn't exist or may have been deleted.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-6 px-4">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Edit Deal</h1>
        <p className="text-muted-foreground">{deal.title}</p>
      </div>
      
      <PropertyDetailsForm 
        initialData={deal.data}
        dealId={deal.id}
        title={deal.title}
        data-testid="form-deal-editor"
      />
    </div>
  );
}