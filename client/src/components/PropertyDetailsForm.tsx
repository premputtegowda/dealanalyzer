import { useState, useRef, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { type PropertyDetails, type Financing, type DevelopmentCosts, type RealEstateDeal, type Deal } from "@shared/schema";
import StepIndicator from "./StepIndicator";
import PropertyDetailsStep from "./PropertyDetailsStep";
import FinancingForm from "./FinancingForm";
import DevelopmentCostsForm from "./DevelopmentCostsForm";
import StepNavigation from "./StepNavigation";
import { Button } from "@/components/ui/button";
import { Save, Loader2 } from "lucide-react";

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

interface PropertyDetailsFormProps {
  initialData?: RealEstateDeal;
  dealId?: string;
  title?: string;
  onSave?: (id: string) => void;
}

export default function PropertyDetailsForm({ initialData, dealId, title, onSave }: PropertyDetailsFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [, setLocation] = useLocation();
  
  // Refs for scrolling to sections on mobile
  const propertyDetailsRef = useRef<HTMLDivElement>(null);
  const financingRef = useRef<HTMLDivElement>(null);
  const developmentCostsRef = useRef<HTMLDivElement>(null);
  
  const defaultDealData: RealEstateDeal = {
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
  };

  const [dealData, setDealData] = useState<RealEstateDeal>(initialData || defaultDealData);
  const [dealTitle, setDealTitle] = useState<string>('');
  const { toast } = useToast();

  // Reset state when initialData changes (for editing different deals)
  useEffect(() => {
    if (initialData) {
      setDealData(initialData);
      // Use the saved deal title if provided, otherwise auto-generate from address
      setDealTitle(title || initialData.propertyDetails.address || '');
    } else {
      setDealData(defaultDealData);
      setDealTitle('');
    }
  }, [dealId, initialData, title]);

  // Save deal mutation
  const saveDealMutation = useMutation({
    mutationFn: async (payload: { data: RealEstateDeal, title?: string }): Promise<Deal> => {
      let response: Response;
      if (dealId) {
        // Update existing deal
        response = await apiRequest('PATCH', `/api/deals/${dealId}`, payload);
      } else {
        // Create new deal - auto-generate title from address if not provided
        const dealPayload = {
          ...payload,
          title: payload.title || payload.data.propertyDetails.address || 'Untitled Deal'
        };
        response = await apiRequest('POST', '/api/deals', dealPayload);
      }
      return await response.json();
    },
    onSuccess: (savedDeal: Deal) => {
      toast({
        title: dealId ? "Deal updated" : "Deal saved",
        description: `"${savedDeal.title}" has been ${dealId ? 'updated' : 'saved'} successfully.`
      });
      
      // Invalidate cache
      queryClient.invalidateQueries({ queryKey: ['/api/deals'] });
      if (dealId) {
        queryClient.invalidateQueries({ queryKey: ['/api/deals', dealId] });
      }
      
      // Call onSave callback
      if (onSave) {
        onSave(savedDeal.id);
      }
      
      // Navigation after save
      if (!dealId) {
        // For new deals, navigate to the edit page
        setTimeout(() => {
          setLocation(`/deals/${savedDeal.id}`);
        }, 1500); // Delay to show the success toast
      }
      // For existing deals, stay on the same page
    },
    onError: () => {
      toast({
        title: "Error",
        description: `Failed to ${dealId ? 'update' : 'save'} deal. Please try again.`,
        variant: "destructive"
      });
    }
  });

  const handleSave = () => {
    const title = dealTitle || dealData.propertyDetails.address || 'Untitled Deal';
    saveDealMutation.mutate({ data: dealData, title });
  };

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

  const canNextStep1 = dealTitle.trim().length > 0 && dealData.propertyDetails.address.trim().length > 0;
  const canNextStep2 = dealData.financing.purchasePrice > 0 && dealData.financing.interestRate > 0;
  const canNextStep3 = true; // Development costs are optional
  
  const canNext = currentStep === 1 ? canNextStep1 : currentStep === 2 ? canNextStep2 : canNextStep3;
  const hasValidData = canNextStep1; // At minimum, need title and address to save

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
              title={dealTitle}
              onTitleChange={setDealTitle}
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
        <div className="flex items-center justify-between">
          <StepNavigation
            currentStep={currentStep}
            totalSteps={steps.length}
            onNext={handleNext}
            onPrevious={handlePrevious}
            canNext={canNext}
          />
          <Button
            onClick={handleSave}
            disabled={!hasValidData || saveDealMutation.isPending}
            variant="outline"
            data-testid="button-save-desktop"
            className="ml-4"
          >
            {saveDealMutation.isPending ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Save className="w-4 h-4 mr-2" />
            )}
            {dealId ? "Update Deal" : "Save Deal"}
          </Button>
        </div>
      </div>

      {/* Mobile navigation */}
      <div className="md:hidden">
        <div className="sticky bottom-0 bg-background border-t border-border p-4 z-50">
          <div className="flex gap-3">
            {currentStep > 1 && (
              <Button
                onClick={handlePrevious}
                variant="secondary"
                className="flex-1 py-3 px-4 font-medium"
                data-testid="button-previous-mobile"
              >
                Previous
              </Button>
            )}
            
            {currentStep < steps.length ? (
              <Button
                onClick={handleNext}
                disabled={!canNext}
                variant="default"
                className="flex-1 py-3 px-4 font-medium"
                data-testid="button-next-mobile"
              >
                Next
              </Button>
            ) : (
              <Button
                onClick={handleSave}
                disabled={!hasValidData || saveDealMutation.isPending}
                className="flex-1 py-3 px-4 font-medium"
                data-testid="button-save-mobile"
              >
                {saveDealMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    {dealId ? "Update Deal" : "Save Deal"}
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}