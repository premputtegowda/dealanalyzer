import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2 } from "lucide-react";
import { type Unit } from "@shared/schema";

interface UnitCardProps {
  unit: Unit;
  onUpdate: (unit: Unit) => void;
  onRemove?: () => void;
  showRemove?: boolean;
  unitNumber?: number;
}

export default function UnitCard({ unit, onUpdate, onRemove, showRemove = false, unitNumber }: UnitCardProps) {
  const handleInputChange = (field: keyof Unit, value: string) => {
    const numericFields = ['bedrooms', 'bathrooms', 'squareFeet', 'rent'];
    const updatedValue = numericFields.includes(field) ? 
      (value === '' ? 0 : Number(value)) : value;
    
    onUpdate({
      ...unit,
      [field]: updatedValue,
    });
  };

  return (
    <Card className="border-card-border hover-elevate">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <h4 className="text-lg font-medium text-foreground">
          {unitNumber ? `Unit ${unitNumber}` : "Unit Details"}
        </h4>
        {showRemove && onRemove && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onRemove}
            className="h-8 w-8 text-destructive hover:text-destructive-foreground hover:bg-destructive"
            data-testid={`button-remove-unit-${unit.id}`}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        )}
      </CardHeader>
      <CardContent className="pt-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor={`bedrooms-${unit.id}`} className="text-sm font-medium text-foreground">
              Bedrooms
            </Label>
            <Input
              id={`bedrooms-${unit.id}`}
              type="number"
              min="0"
              max="10"
              value={unit.bedrooms}
              onChange={(e) => handleInputChange('bedrooms', e.target.value)}
              data-testid={`input-bedrooms-${unit.id}`}
              className="w-full"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor={`bathrooms-${unit.id}`} className="text-sm font-medium text-foreground">
              Bathrooms
            </Label>
            <Input
              id={`bathrooms-${unit.id}`}
              type="number"
              min="0"
              max="10"
              step="0.5"
              value={unit.bathrooms}
              onChange={(e) => handleInputChange('bathrooms', e.target.value)}
              data-testid={`input-bathrooms-${unit.id}`}
              className="w-full"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor={`sqft-${unit.id}`} className="text-sm font-medium text-foreground">
              Square Feet (Optional)
            </Label>
            <Input
              id={`sqft-${unit.id}`}
              type="number"
              min="0"
              value={unit.squareFeet || ''}
              onChange={(e) => handleInputChange('squareFeet', e.target.value)}
              data-testid={`input-sqft-${unit.id}`}
              className="w-full"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor={`rent-${unit.id}`} className="text-sm font-medium text-foreground">
              Monthly Rent (Optional)
            </Label>
            <Input
              id={`rent-${unit.id}`}
              type="number"
              min="0"
              value={unit.rent || ''}
              onChange={(e) => handleInputChange('rent', e.target.value)}
              placeholder="$0"
              data-testid={`input-rent-${unit.id}`}
              className="w-full"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}