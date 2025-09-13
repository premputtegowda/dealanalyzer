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
    <div className="pt-6 border-t border-border">
      {/* Desktop Layout */}
      <div className="hidden sm:flex justify-between items-center">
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

      {/* Mobile Layout */}
      <div className="sm:hidden space-y-3">
        <div className="flex justify-center">
          <Button 
            variant="outline" 
            onClick={() => console.log("Deal saved as draft")}
            disabled={isLoading}
            data-testid="button-save-draft"
            className="w-full max-w-xs"
          >
            Save Draft
          </Button>
        </div>
        
        <div className="flex gap-3">
          {!isFirstStep && (
            <Button
              variant="outline"
              onClick={onPrevious}
              disabled={isLoading}
              data-testid="button-previous"
              className="flex items-center gap-2 flex-1"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </Button>
          )}
          
          <Button
            onClick={onNext}
            disabled={!canNext || isLoading}
            data-testid={isLastStep ? "button-finish" : "button-next"}
            className={`flex items-center gap-2 ${isFirstStep ? "w-full" : "flex-1"}`}
          >
            {isLastStep ? "Complete Analysis" : "Next"}
            {!isLastStep && <ChevronRight className="w-4 h-4" />}
          </Button>
        </div>
      </div>
    </div>
  );
}