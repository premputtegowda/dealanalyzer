import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Building, MapPin, Plus, DollarSign, Calendar, Users } from "lucide-react";
import type { Deal } from "@shared/schema";

export default function SavedDeals() {
  const { data: deals, isLoading, error } = useQuery<Deal[]>({
    queryKey: ['/api/deals'],
  });

  if (isLoading) {
    return (
      <div className="container mx-auto p-6 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold mb-2">Saved Deals</h1>
          <p className="text-muted-foreground">Your saved property deal analyses</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, index) => (
            <Card key={index} className="hover-elevate">
              <CardHeader>
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                  <div className="flex gap-2">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-20" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-6 max-w-6xl">
        <div className="text-center py-12">
          <p className="text-destructive mb-4">Failed to load saved deals</p>
          <Button onClick={() => window.location.reload()}>
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  if (!deals || deals.length === 0) {
    return (
      <div className="container mx-auto p-6 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold mb-2">Saved Deals</h1>
          <p className="text-muted-foreground">Your saved property deal analyses</p>
        </div>
        <div className="text-center py-12">
          <Building className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-medium mb-2">No saved deals yet</h3>
          <p className="text-muted-foreground mb-6">
            Start analyzing your first property deal to see it here
          </p>
          <Link href="/deals/new">
            <Button data-testid="button-create-new-deal">
              <Plus className="w-4 h-4 mr-2" />
              Create New Deal
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Saved Deals</h1>
          <p className="text-muted-foreground">Your saved property deal analyses</p>
        </div>
        <Link href="/deals/new">
          <Button data-testid="button-create-new-deal">
            <Plus className="w-4 h-4 mr-2" />
            New Deal
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {deals.map((deal) => (
          <Link key={deal.id} href={`/deals/${deal.id}`}>
            <Card 
              className="hover-elevate cursor-pointer transition-all duration-200"
              data-testid={`card-deal-${deal.id}`}
            >
              <CardHeader className="pb-4">
                <CardTitle className="text-lg leading-tight truncate">
                  {deal.title}
                </CardTitle>
                <CardDescription className="flex items-center gap-1 text-sm">
                  <MapPin className="w-3 h-3 flex-shrink-0" />
                  <span className="truncate">
                    {deal.data.propertyDetails.address}
                  </span>
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Purchase Price</span>
                  <span className="font-medium" data-testid={`text-price-${deal.id}`}>
                    {formatCurrency(deal.data.financing.purchasePrice)}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs">
                    <Building className="w-3 h-3 mr-1" />
                    {deal.data.propertyDetails.propertyType.replace('-', ' ')}
                  </Badge>
                  
                  <Badge variant="outline" className="text-xs">
                    <Users className="w-3 h-3 mr-1" />
                    {deal.data.propertyDetails.units.length} {deal.data.propertyDetails.units.length === 1 ? 'unit' : 'units'}
                  </Badge>

                  {deal.data.financing.monthlyPayment > 0 && (
                    <Badge variant="outline" className="text-xs">
                      <DollarSign className="w-3 h-3 mr-1" />
                      {formatCurrency(deal.data.financing.monthlyPayment)}/mo
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>Updated {formatDate(deal.updatedAt)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}