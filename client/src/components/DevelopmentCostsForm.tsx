import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import { type DevelopmentCosts, type CostItem } from "@shared/schema";
import FormSection from "./FormSection";

interface DevelopmentCostsFormProps {
  data: DevelopmentCosts;
  onChange: (data: DevelopmentCosts) => void;
}

export default function DevelopmentCostsForm({ data, onChange }: DevelopmentCostsFormProps) {
  const [costs, setCosts] = useState<DevelopmentCosts>(data);

  const updateCosts = (updates: Partial<DevelopmentCosts>) => {
    const updated = { ...costs, ...updates };
    
    // Auto-calculate totals
    updated.totalHardCosts = updated.hardCosts.reduce((sum, item) => sum + item.amount, 0);
    updated.totalSoftCosts = updated.softCosts.reduce((sum, item) => sum + item.amount, 0);
    updated.totalDevelopmentCosts = updated.totalHardCosts + updated.totalSoftCosts;
    
    setCosts(updated);
    onChange(updated);
  };

  useEffect(() => {
    setCosts(data);
  }, [data]);

  const addCostItem = (type: 'hardCosts' | 'softCosts') => {
    const newItem: CostItem = {
      id: Date.now().toString(),
      description: "",
      amount: 0,
    };
    
    const currentItems = costs[type];
    updateCosts({
      [type]: [...currentItems, newItem],
    });
    
    console.log(`Added new ${type.slice(0, -5)} cost item:`, newItem);
  };

  const updateCostItem = (type: 'hardCosts' | 'softCosts', itemId: string, updates: Partial<CostItem>) => {
    const currentItems = costs[type];
    const updatedItems = currentItems.map(item => 
      item.id === itemId ? { ...item, ...updates } : item
    );
    
    updateCosts({
      [type]: updatedItems,
    });
    
    console.log(`Updated ${type.slice(0, -5)} cost item ${itemId}:`, updates);
  };

  const removeCostItem = (type: 'hardCosts' | 'softCosts', itemId: string) => {
    const currentItems = costs[type];
    const filteredItems = currentItems.filter(item => item.id !== itemId);
    
    updateCosts({
      [type]: filteredItems,
    });
    
    console.log(`Removed ${type.slice(0, -5)} cost item:`, itemId);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const CostItemRow = ({ item, type }: { item: CostItem; type: 'hardCosts' | 'softCosts' }) => (
    <div className="flex gap-2 items-end">
      <div className="flex-1 space-y-2">
        <Label htmlFor={`${type}-desc-${item.id}`} className="text-sm font-medium text-foreground">
          Description
        </Label>
        <Input
          id={`${type}-desc-${item.id}`}
          type="text"
          value={item.description}
          onChange={(e) => updateCostItem(type, item.id, { description: e.target.value })}
          placeholder="e.g., Kitchen renovation, Flooring"
          data-testid={`input-${type}-description-${item.id}`}
          className="w-full"
        />
      </div>
      <div className="w-32 space-y-2">
        <Label htmlFor={`${type}-amount-${item.id}`} className="text-sm font-medium text-foreground">
          Amount
        </Label>
        <Input
          id={`${type}-amount-${item.id}`}
          type="number"
          min="0"
          step="100"
          value={item.amount || ''}
          onChange={(e) => updateCostItem(type, item.id, { amount: Number(e.target.value) || 0 })}
          placeholder="$0"
          data-testid={`input-${type}-amount-${item.id}`}
          className="w-full"
        />
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => removeCostItem(type, item.id)}
        className="h-9 w-9 text-destructive hover:text-destructive-foreground hover:bg-destructive"
        data-testid={`button-remove-${type}-${item.id}`}
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );

  const CostSection = ({ 
    title, 
    type, 
    items, 
    total 
  }: { 
    title: string; 
    type: 'hardCosts' | 'softCosts'; 
    items: CostItem[]; 
    total: number; 
  }) => (
    <Card className="border-card-border">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-foreground flex items-center justify-between">
          {title}
          <span className="text-base font-medium text-primary">
            {formatCurrency(total)}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-4">
          {items.map((item) => (
            <CostItemRow key={item.id} item={item} type={type} />
          ))}
          
          <Button
            type="button"
            variant="outline"
            onClick={() => addCostItem(type)}
            className="w-full border-dashed border-2 h-10 hover-elevate"
            data-testid={`button-add-${type}`}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add {title.slice(0, -6)} Item
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <FormSection 
      title="Development/Rehab Costs" 
      description="Enter construction and development costs for your property"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CostSection
            title="Hard Costs"
            type="hardCosts"
            items={costs.hardCosts}
            total={costs.totalHardCosts}
          />
          
          <CostSection
            title="Soft Costs"
            type="softCosts"
            items={costs.softCosts}
            total={costs.totalSoftCosts}
          />
        </div>

        {/* Summary */}
        {costs.totalDevelopmentCosts > 0 && (
          <div className="bg-accent/50 rounded-md p-3 sm:p-4 border border-accent-border">
            <h4 className="text-sm font-medium text-foreground mb-2">Development Cost Summary</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              <div className="text-muted-foreground">Total Hard Costs:</div>
              <div className="font-medium text-foreground">{formatCurrency(costs.totalHardCosts)}</div>
              
              <div className="text-muted-foreground">Total Soft Costs:</div>
              <div className="font-medium text-foreground">{formatCurrency(costs.totalSoftCosts)}</div>
              
              <div className="text-muted-foreground font-medium border-t border-border pt-2">Total Development:</div>
              <div className="font-semibold text-primary border-t border-border pt-2">{formatCurrency(costs.totalDevelopmentCosts)}</div>
            </div>
          </div>
        )}
      </div>
    </FormSection>
  );
}