import { CheckCircle, Circle } from "lucide-react";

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
  return (
    <div className="w-full mb-6 sm:mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isActive = currentStep === step.id;
          const isCompleted = completedSteps.includes(step.id);
          const isLast = index === steps.length - 1;

          const canClick = onStepClick; // Always allow clicking if onStepClick is provided

          return (
            <div key={step.id} className="flex items-center flex-1">
              <div 
                className={`flex flex-col items-center ${canClick ? 'cursor-pointer' : ''}`}
                onClick={() => canClick && onStepClick(step.id)}
              >
                <div className={`flex items-center justify-center rounded-full border-2 transition-all duration-500 ease-in-out ${
                  isActive 
                    ? "w-10 h-10 sm:w-12 sm:h-12 border-primary text-primary bg-background scale-110"
                    : isCompleted
                    ? "w-8 h-8 sm:w-10 sm:h-10 bg-primary border-primary text-primary-foreground"
                    : "w-8 h-8 sm:w-10 sm:h-10 border-border text-muted-foreground bg-background"
                } ${canClick ? 'hover:border-primary hover:scale-105' : ''}`}>
                  {isCompleted ? (
                    <CheckCircle className={`transition-all duration-500 ease-in-out ${isActive ? 'w-5 h-5 sm:w-7 sm:h-7' : 'w-4 h-4 sm:w-6 sm:h-6'}`} />
                  ) : (
                    <Circle className={`transition-all duration-500 ease-in-out ${isActive ? 'w-5 h-5 sm:w-7 sm:h-7' : 'w-4 h-4 sm:w-6 sm:h-6'}`} />
                  )}
                </div>
                <div className="mt-1 sm:mt-2 text-center">
                  <p className={`font-medium transition-all duration-500 ease-in-out ${
                    isActive ? "text-sm sm:text-base text-primary font-semibold" : "text-xs sm:text-sm"
                  } ${
                    isActive ? "text-primary" : isCompleted ? "text-foreground" : "text-muted-foreground"
                  } ${canClick ? 'hover:text-primary' : ''}`}>
                    {step.title}
                  </p>
                  <p className="text-xs text-muted-foreground hidden sm:block transition-all duration-500 ease-in-out">
                    {step.description}
                  </p>
                </div>
              </div>
              {!isLast && (
                <div className={`flex-1 h-0.5 mx-2 sm:mx-4 transition-all duration-500 ease-in-out ${
                  isCompleted ? "bg-primary" : "bg-border"
                }`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}