import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { type PropertyDetails, type PropertyType, type Unit } from "@shared/schema";
import FormSection from "./FormSection";
import PropertyTypeSelector from "./PropertyTypeSelector";
import UnitCard from "./UnitCard";

interface PropertyDetailsStepProps {
  data: PropertyDetails;
  onChange: (data: PropertyDetails) => void;
  title: string;
  onTitleChange: (title: string) => void;
}

export default function PropertyDetailsStep({ data, onChange, title, onTitleChange }: PropertyDetailsStepProps) {
  const handleAddressChange = (address: string) => {
    onChange({ ...data, address });
    // Auto-generate title from address if no title is set
    if (!title && address.trim()) {
      onTitleChange(address.trim());
    }
  };

  const handlePropertyTypeChange = (propertyType: PropertyType) => {
    console.log(`Property type changed to: ${propertyType}`);
    // If changing from multifamily to single family, keep only first unit
    if (propertyType === "single-family" && data.units.length > 1) {
      onChange({
        ...data,
        propertyType,
        units: [data.units[0]],
      });
    } else {
      onChange({ ...data, propertyType });
    }
  };

  const handleUnitUpdate = (unitId: string, updatedUnit: Unit) => {
    console.log(`Unit ${unitId} updated:`, updatedUnit);
    onChange({
      ...data,
      units: data.units.map(unit => 
        unit.id === unitId ? updatedUnit : unit
      ),
    });
  };

  const handleAddUnit = () => {
    const newUnit: Unit = {
      id: Date.now().toString(),
      bedrooms: 0,
      bathrooms: 0,
      squareFeet: undefined,
      rent: undefined,
    };
    console.log("Adding new unit:", newUnit);
    onChange({
      ...data,
      units: [...data.units, newUnit],
    });
  };

  const handleRemoveUnit = (unitId: string) => {
    console.log(`Removing unit: ${unitId}`);
    onChange({
      ...data,
      units: data.units.filter(unit => unit.id !== unitId),
    });
  };

  const canAddUnits = data.propertyType === "multifamily";
  const canRemoveUnits = data.units.length > 1;

  return (
    <div className="space-y-6">
      {/* Basic Property Information */}
      <FormSection 
        title="Property Information" 
        description="Enter the basic details about the property"
      >
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm font-medium text-foreground">
              Deal Title *
            </Label>
            <Input
              id="title"
              type="text"
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              placeholder="Enter a name for this deal"
              data-testid="input-title"
              className="w-full"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="address" className="text-sm font-medium text-foreground">
              Property Address *
            </Label>
            <Input
              id="address"
              type="text"
              value={data.address}
              onChange={(e) => handleAddressChange(e.target.value)}
              placeholder="123 Main St, City, State 12345"
              data-testid="input-address"
              className="w-full"
            />
          </div>
          
          <div className="space-y-2">
            <Label className="text-sm font-medium text-foreground">
              Property Type *
            </Label>
            <PropertyTypeSelector 
              selectedType={data.propertyType}
              onTypeChange={handlePropertyTypeChange}
            />
          </div>
        </div>
      </FormSection>

      {/* Units Section */}
      <FormSection 
        title="Unit Details" 
        description={canAddUnits ? "Configure each unit in your multifamily property" : "Configure your property details"}
      >
        <div className="space-y-4">
          {data.units.map((unit, index) => (
            <UnitCard
              key={unit.id}
              unit={unit}
              onUpdate={(updatedUnit) => handleUnitUpdate(unit.id, updatedUnit)}
              onRemove={canRemoveUnits ? () => handleRemoveUnit(unit.id) : undefined}
              showRemove={canRemoveUnits}
              unitNumber={canAddUnits ? index + 1 : undefined}
            />
          ))}
          
          {canAddUnits && (
            <Button
              type="button"
              variant="outline"
              onClick={handleAddUnit}
              className="w-full border-dashed border-2 h-12 hover-elevate"
              data-testid="button-add-unit"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Another Unit
            </Button>
          )}
        </div>
      </FormSection>
    </div>
  );
}