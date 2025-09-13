import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface StepNavigationProps {
  currentStep: number;
  totalSteps: number;
  onNext: () => void;
  onPrevious: () => void;
  canNext: boolean;
  isLoading?: boolean;
}

export default function StepNavigation({ 
  currentStep, 
  totalSteps, 
  onNext, 
  onPrevious, 
  canNext,
  isLoading = false 
}: StepNavigationProps) {
  const isFirstStep = currentStep === 1;
  const isLastStep = currentStep === totalSteps;

  return (
    <div className="flex justify-between items-center pt-6 border-t border-border">
      <div>
        {!isFirstStep && (
          <Button
            variant="outline"
            onClick={onPrevious}
            disabled={isLoading}
            data-testid="button-previous"
            className="flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </Button>
        )}
      </div>

      <div className="flex items-center gap-3">
        <Button 
          variant="outline" 
          onClick={() => console.log("Deal saved as draft")}
          disabled={isLoading}
          data-testid="button-save-draft"
        >
          Save Draft
        </Button>
        
        <Button
          onClick={onNext}
          disabled={!canNext || isLoading}
          data-testid={isLastStep ? "button-finish" : "button-next"}
          className="flex items-center gap-2"
        >
          {isLastStep ? "Complete Analysis" : "Next"}
          {!isLastStep && <ChevronRight className="w-4 h-4" />}
        </Button>
      </div>
    </div>
  );
}