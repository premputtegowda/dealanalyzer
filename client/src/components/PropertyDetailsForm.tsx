import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";
import { type PropertyDetails, type PropertyType, type Unit } from "@shared/schema";
import FormSection from "./FormSection";
import PropertyTypeSelector from "./PropertyTypeSelector";
import UnitCard from "./UnitCard";

export default function PropertyDetailsForm() {
  const [formData, setFormData] = useState<PropertyDetails>({
    address: "",
    propertyType: "single-family",
    units: [
      {
        id: "1",
        bedrooms: 0,
        bathrooms: 0,
        squareFeet: undefined,
        rent: undefined,
      }
    ],
  });

  const handleAddressChange = (address: string) => {
    setFormData(prev => ({ ...prev, address }));
  };

  const handlePropertyTypeChange = (propertyType: PropertyType) => {
    console.log(`Property type changed to: ${propertyType}`);
    setFormData(prev => {
      // If changing from multifamily to single family, keep only first unit
      if (propertyType === "single-family" && prev.units.length > 1) {
        return {
          ...prev,
          propertyType,
          units: [prev.units[0]],
        };
      }
      return { ...prev, propertyType };
    });
  };

  const handleUnitUpdate = (unitId: string, updatedUnit: Unit) => {
    console.log(`Unit ${unitId} updated:`, updatedUnit);
    setFormData(prev => ({
      ...prev,
      units: prev.units.map(unit => 
        unit.id === unitId ? updatedUnit : unit
      ),
    }));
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
    setFormData(prev => ({
      ...prev,
      units: [...prev.units, newUnit],
    }));
  };

  const handleRemoveUnit = (unitId: string) => {
    console.log(`Removing unit: ${unitId}`);
    setFormData(prev => ({
      ...prev,
      units: prev.units.filter(unit => unit.id !== unitId),
    }));
  };

  const canAddUnits = formData.propertyType === "multifamily";
  const canRemoveUnits = formData.units.length > 1;

  return (
    <div className="space-y-6">
      {/* Basic Property Information */}
      <FormSection 
        title="Property Information" 
        description="Enter the basic details about the property"
      >
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="address" className="text-sm font-medium text-foreground">
              Property Address *
            </Label>
            <Input
              id="address"
              type="text"
              value={formData.address}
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
              selectedType={formData.propertyType}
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
          {formData.units.map((unit, index) => (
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

      {/* Form Actions */}
      <div className="flex justify-end gap-3">
        <Button 
          variant="outline" 
          onClick={() => console.log("Form saved as draft")}
          data-testid="button-save-draft"
        >
          Save Draft
        </Button>
        <Button 
          onClick={() => console.log("Form data:", formData)}
          data-testid="button-continue"
        >
          Continue to Analysis
        </Button>
      </div>
    </div>
  );
}