import { useState, useRef } from "react";
import { type PropertyDetails, type Financing, type DevelopmentCosts, type RealEstateDeal } from "@shared/schema";
import StepIndicator from "./StepIndicator";
import PropertyDetailsStep from "./PropertyDetailsStep";
import FinancingForm from "./FinancingForm";
import DevelopmentCostsForm from "./DevelopmentCostsForm";
import StepNavigation from "./StepNavigation";

const steps = [
  {
    id: 1,
    title: "Property Details",
    description: "Basic information and units"
  },
  {
    id: 2,
    title: "Financing",
    description: "Loan and payment details"
  },
  {
    id: 3,
    title: "Development Costs",
    description: "Hard and soft costs"
  }
];

export default function PropertyDetailsForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  
  // Refs for scrolling to sections on mobile
  const propertyDetailsRef = useRef<HTMLDivElement>(null);
  const financingRef = useRef<HTMLDivElement>(null);
  const developmentCostsRef = useRef<HTMLDivElement>(null);
  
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
    developmentCosts: {
      hardCosts: [],
      softCosts: [],
      totalHardCosts: 0,
      totalSoftCosts: 0,
      totalDevelopmentCosts: 0,
    },
  });

  const handlePropertyDetailsChange = (propertyDetails: PropertyDetails) => {
    setDealData(prev => ({
      ...prev,
      propertyDetails
    }));
  };

  const handleFinancingChange = (financing: Financing) => {
    setDealData(prev => ({
      ...prev,
      financing
    }));
  };

  const handleDevelopmentCostsChange = (developmentCosts: DevelopmentCosts) => {
    setDealData(prev => ({
      ...prev,
      developmentCosts
    }));
  };

  const handleNext = () => {
    // Mark current step as completed
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps(prev => [...prev, currentStep]);
    }
    
    if (currentStep < steps.length) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Final step - complete the analysis
      console.log("Complete deal data:", dealData);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleStepClick = (stepId: number) => {
    console.log(`Navigating to step: ${stepId}`);
    setCurrentStep(stepId);
  };

  const canNextStep1 = dealData.propertyDetails.address.trim().length > 0;
  const canNextStep2 = dealData.financing.purchasePrice > 0 && dealData.financing.interestRate > 0;
  const canNextStep3 = true; // Development costs are optional
  
  const canNext = currentStep === 1 ? canNextStep1 : currentStep === 2 ? canNextStep2 : canNextStep3;

  return (
    <div className="space-y-6">
      <StepIndicator 
        steps={steps}
        currentStep={currentStep}
        completedSteps={completedSteps}
        onStepClick={handleStepClick}
      />

      {/* Main content area - single section view for all screen sizes */}
      <div className="min-h-[500px] relative">
        {currentStep === 1 && (
          <div className="animate-in fade-in duration-700 ease-in-out opacity-0 animate-fade-in-slow">
            <PropertyDetailsStep
              data={dealData.propertyDetails}
              onChange={handlePropertyDetailsChange}
            />
          </div>
        )}

        {currentStep === 2 && (
          <div className="animate-in fade-in duration-700 ease-in-out opacity-0 animate-fade-in-slow">
            <FinancingForm 
              data={dealData.financing}
              onChange={handleFinancingChange}
            />
          </div>
        )}

        {currentStep === 3 && (
          <div className="animate-in fade-in duration-700 ease-in-out opacity-0 animate-fade-in-slow">
            <DevelopmentCostsForm 
              data={dealData.developmentCosts}
              onChange={handleDevelopmentCostsChange}
            />
          </div>
        )}
      </div>

      {/* Navigation - visible on desktop, modified for mobile */}
      <div className="hidden md:block">
        <StepNavigation
          currentStep={currentStep}
          totalSteps={steps.length}
          onNext={handleNext}
          onPrevious={handlePrevious}
          canNext={canNext}
        />
      </div>

      {/* Mobile navigation */}
      <div className="md:hidden">
        <div className="sticky bottom-0 bg-background border-t border-border p-4 z-50">
          <div className="flex gap-3">
            {currentStep > 1 && (
              <button
                onClick={handlePrevious}
                className="flex-1 bg-secondary text-secondary-foreground py-3 px-4 rounded-md font-medium transition-all duration-200 hover:bg-secondary/80 active:scale-95"
                data-testid="button-previous-mobile"
                style={{ pointerEvents: 'auto' }}
              >
                Previous
              </button>
            )}
            
            {currentStep < steps.length ? (
              <button
                onClick={handleNext}
                disabled={!canNext}
                className="flex-1 bg-primary text-primary-foreground py-3 px-4 rounded-md font-medium transition-all duration-200 hover:bg-primary/80 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-primary"
                data-testid="button-next-mobile"
                style={{ pointerEvents: canNext ? 'auto' : 'none' }}
              >
                Next
              </button>
            ) : (
              <button
                onClick={() => console.log("Deal saved as draft")}
                className="flex-1 bg-primary text-primary-foreground py-3 px-4 rounded-md font-medium transition-all duration-200 hover:bg-primary/80 active:scale-95"
                data-testid="button-save-mobile"
                style={{ pointerEvents: 'auto' }}
              >
                Save Draft
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}