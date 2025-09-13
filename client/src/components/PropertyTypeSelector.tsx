import { Button } from "@/components/ui/button";
import { type PropertyType } from "@shared/schema";
import { Home, Building, Building2, Castle } from "lucide-react";

interface PropertyTypeSelectorProps {
  selectedType: PropertyType;
  onTypeChange: (type: PropertyType) => void;
}

const propertyTypes = [
  { value: "single-family" as PropertyType, label: "Single Family", icon: Home },
  { value: "multifamily" as PropertyType, label: "Multifamily", icon: Building },
  { value: "condo" as PropertyType, label: "Condo", icon: Building2 },
  { value: "townhouse" as PropertyType, label: "Townhouse", icon: Castle },
];

export default function PropertyTypeSelector({ selectedType, onTypeChange }: PropertyTypeSelectorProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {propertyTypes.map(({ value, label, icon: Icon }) => (
        <Button
          key={value}
          variant={selectedType === value ? "default" : "outline"}
          className="h-auto p-4 flex-col gap-2 hover-elevate"
          onClick={() => onTypeChange(value)}
          data-testid={`button-property-type-${value}`}
        >
          <Icon className="w-5 h-5" />
          <span className="text-sm font-medium">{label}</span>
        </Button>
      ))}
    </div>
  );
}