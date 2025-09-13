import { CheckCircle, Circle } from "lucide-react";
import { useEffect, useRef } from "react";

interface Step {
  id: number;
  title: string;
  description: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
  completedSteps: number[];
  onStepClick?: (stepId: number) => void;
}

export default function StepIndicator({ steps, currentStep, completedSteps, onStepClick }: StepIndicatorProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to active step on mobile
  useEffect(() => {
    if (scrollContainerRef.current) {
      const activeStepIndex = steps.findIndex(step => step.id === currentStep);
      const activeStepElement = scrollContainerRef.current.children[activeStepIndex] as HTMLElement;
      
      if (activeStepElement) {
        activeStepElement.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center'
        });
      }
    }
  }, [currentStep, steps]);

  return (
    <div className="w-full mb-6 sm:mb-8">
      {/* Desktop Layout - Traditional horizontal layout */}
      <div className="hidden sm:flex items-center justify-between">
        {steps.map((step, index) => {
          const isActive = currentStep === step.id;
          const isCompleted = completedSteps.includes(step.id);
          const isLast = index === steps.length - 1;
          const canClick = onStepClick;

          return (
            <div key={step.id} className="flex items-center flex-1">
              <div 
                className={`flex flex-col items-center ${canClick ? 'cursor-pointer' : ''}`}
                onClick={() => canClick && onStepClick(step.id)}
              >
                <div className={`flex items-center justify-center rounded-full border-2 transition-all duration-500 ease-in-out ${
                  isActive 
                    ? "w-12 h-12 border-primary text-primary bg-background scale-110"
                    : isCompleted
                    ? "w-10 h-10 bg-primary border-primary text-primary-foreground"
                    : "w-10 h-10 border-border text-muted-foreground bg-background"
                } ${canClick ? 'hover:border-primary hover:scale-105' : ''}`}>
                  {isCompleted ? (
                    <CheckCircle className={`transition-all duration-500 ease-in-out ${isActive ? 'w-7 h-7' : 'w-6 h-6'}`} />
                  ) : (
                    <Circle className={`transition-all duration-500 ease-in-out ${isActive ? 'w-7 h-7' : 'w-6 h-6'}`} />
                  )}
                </div>
                <div className="mt-2 text-center">
                  <p className={`font-medium transition-all duration-500 ease-in-out ${
                    isActive ? "text-base text-primary font-semibold" : "text-sm"
                  } ${
                    isActive ? "text-primary" : isCompleted ? "text-foreground" : "text-muted-foreground"
                  } ${canClick ? 'hover:text-primary' : ''}`}>
                    {step.title}
                  </p>
                  <p className="text-xs text-muted-foreground transition-all duration-500 ease-in-out">
                    {step.description}
                  </p>
                </div>
              </div>
              {!isLast && (
                <div className={`flex-1 h-0.5 mx-4 transition-all duration-500 ease-in-out ${
                  isCompleted ? "bg-primary" : "bg-border"
                }`} />
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile Layout - Horizontal scrolling */}
      <div className="sm:hidden">
        <div 
          ref={scrollContainerRef}
          className="flex gap-8 overflow-x-auto pb-4 px-4 scrollbar-hide"
          style={{ 
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          {steps.map((step) => {
            const isActive = currentStep === step.id;
            const isCompleted = completedSteps.includes(step.id);
            const canClick = onStepClick;

            return (
              <div 
                key={step.id} 
                className="flex flex-col items-center min-w-[120px] flex-shrink-0"
                style={{ scrollSnapAlign: 'center' }}
                onClick={() => canClick && onStepClick(step.id)}
              >
                <div className={`flex items-center justify-center rounded-full border-2 transition-all duration-500 ease-in-out ${
                  isActive 
                    ? "w-12 h-12 border-primary text-primary bg-background scale-110"
                    : isCompleted
                    ? "w-10 h-10 bg-primary border-primary text-primary-foreground"
                    : "w-10 h-10 border-border text-muted-foreground bg-background"
                } ${canClick ? 'cursor-pointer hover:border-primary hover:scale-105' : ''}`}>
                  {isCompleted ? (
                    <CheckCircle className={`transition-all duration-500 ease-in-out ${isActive ? 'w-7 h-7' : 'w-6 h-6'}`} />
                  ) : (
                    <Circle className={`transition-all duration-500 ease-in-out ${isActive ? 'w-7 h-7' : 'w-6 h-6'}`} />
                  )}
                </div>
                <div className="mt-2 text-center">
                  <p className={`font-medium transition-all duration-500 ease-in-out whitespace-nowrap ${
                    isActive ? "text-sm text-primary font-semibold" : "text-xs"
                  } ${
                    isActive ? "text-primary" : isCompleted ? "text-foreground" : "text-muted-foreground"
                  } ${canClick ? 'hover:text-primary' : ''}`}>
                    {step.title}
                  </p>
                  <p className="text-xs text-muted-foreground transition-all duration-500 ease-in-out whitespace-nowrap">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}