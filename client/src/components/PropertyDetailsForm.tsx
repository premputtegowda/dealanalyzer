import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";
import { type PropertyDetails, type PropertyType, type Unit, type Financing, type RealEstateDeal } from "@shared/schema";
import FormSection from "./FormSection";
import PropertyTypeSelector from "./PropertyTypeSelector";
import UnitCard from "./UnitCard";
import FinancingForm from "./FinancingForm";

export default function PropertyDetailsForm() {
  const [dealData, setDealData] = useState<RealEstateDeal>({
    propertyDetails: {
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
    },
    financing: {
      purchasePrice: 0,
      downPaymentType: "percentage",
      downPaymentAmount: 0,
      downPaymentPercentage: 20,
      loanAmount: 0,
      interestRate: 6.5,
      loanTermYears: 30,
      monthlyPayment: 0,
      pmiRate: undefined,
      closingCosts: undefined,
      propertyTaxes: undefined,
      insurance: undefined,
    },
  });

  const handleAddressChange = (address: string) => {
    setDealData(prev => ({
      ...prev,
      propertyDetails: { ...prev.propertyDetails, address }
    }));
  };

  const handlePropertyTypeChange = (propertyType: PropertyType) => {
    console.log(`Property type changed to: ${propertyType}`);
    setDealData(prev => {
      // If changing from multifamily to single family, keep only first unit
      if (propertyType === "single-family" && prev.propertyDetails.units.length > 1) {
        return {
          ...prev,
          propertyDetails: {
            ...prev.propertyDetails,
            propertyType,
            units: [prev.propertyDetails.units[0]],
          }
        };
      }
      return {
        ...prev,
        propertyDetails: { ...prev.propertyDetails, propertyType }
      };
    });
  };

  const handleUnitUpdate = (unitId: string, updatedUnit: Unit) => {
    console.log(`Unit ${unitId} updated:`, updatedUnit);
    setDealData(prev => ({
      ...prev,
      propertyDetails: {
        ...prev.propertyDetails,
        units: prev.propertyDetails.units.map(unit => 
          unit.id === unitId ? updatedUnit : unit
        ),
      }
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
    setDealData(prev => ({
      ...prev,
      propertyDetails: {
        ...prev.propertyDetails,
        units: [...prev.propertyDetails.units, newUnit],
      }
    }));
  };

  const handleRemoveUnit = (unitId: string) => {
    console.log(`Removing unit: ${unitId}`);
    setDealData(prev => ({
      ...prev,
      propertyDetails: {
        ...prev.propertyDetails,
        units: prev.propertyDetails.units.filter(unit => unit.id !== unitId),
      }
    }));
  };

  const handleFinancingChange = (financing: Financing) => {
    setDealData(prev => ({
      ...prev,
      financing
    }));
  };

  const canAddUnits = dealData.propertyDetails.propertyType === "multifamily";
  const canRemoveUnits = dealData.propertyDetails.units.length > 1;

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
              value={dealData.propertyDetails.address}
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
              selectedType={dealData.propertyDetails.propertyType}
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
          {dealData.propertyDetails.units.map((unit, index) => (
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

      {/* Financing Section */}
      <FinancingForm 
        data={dealData.financing}
        onChange={handleFinancingChange}
      />

      {/* Form Actions */}
      <div className="flex justify-end gap-3">
        <Button 
          variant="outline" 
          onClick={() => console.log("Deal saved as draft")}
          data-testid="button-save-draft"
        >
          Save Draft
        </Button>
        <Button 
          onClick={() => console.log("Complete deal data:", dealData)}
          data-testid="button-continue"
        >
          Continue to Analysis
        </Button>
      </div>
    </div>
  );
}