import { useState } from "react";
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
    // Allow navigation to completed steps, current step, or next step if current is completed
    const canNavigate = completedSteps.includes(stepId) || 
                       stepId === currentStep || 
                       (completedSteps.includes(currentStep) && stepId === currentStep + 1);
    
    if (canNavigate) {
      console.log(`Navigating to step: ${stepId}`);
      setCurrentStep(stepId);
    }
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

      <div className="min-h-[500px]">
        {currentStep === 1 && (
          <PropertyDetailsStep
            data={dealData.propertyDetails}
            onChange={handlePropertyDetailsChange}
          />
        )}

        {currentStep === 2 && (
          <FinancingForm 
            data={dealData.financing}
            onChange={handleFinancingChange}
          />
        )}

        {currentStep === 3 && (
          <DevelopmentCostsForm 
            data={dealData.developmentCosts}
            onChange={handleDevelopmentCostsChange}
          />
        )}
      </div>

      <StepNavigation
        currentStep={currentStep}
        totalSteps={steps.length}
        onNext={handleNext}
        onPrevious={handlePrevious}
        canNext={canNext}
      />
    </div>
  );
}