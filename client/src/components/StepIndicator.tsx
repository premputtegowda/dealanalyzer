import { CheckCircle, Circle } from "lucide-react";
import { useEffect, useRef, useState } from "react";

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
  const [scrollState, setScrollState] = useState({ canScrollLeft: false, canScrollRight: false });
  const [hasShownHint, setHasShownHint] = useState(false);

  // Check scroll state for fade indicators
  const updateScrollState = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setScrollState({
        canScrollLeft: scrollLeft > 1,
        canScrollRight: scrollLeft + clientWidth < scrollWidth - 1
      });
    }
  };

  // Auto-scroll to active step on mobile with improved centering
  useEffect(() => {
    if (scrollContainerRef.current) {
      // Wait for any animations to settle before scrolling
      const timer = setTimeout(() => {
        if (scrollContainerRef.current) {
          const activeStepIndex = steps.findIndex(step => step.id === currentStep);
          // Skip the sr-only div by adding 1 to the index
          const stepElements = Array.from(scrollContainerRef.current.children) as HTMLElement[];
          const activeStepElement = stepElements[activeStepIndex + 1]; // +1 to skip sr-only div
          
          if (activeStepElement) {
            const container = scrollContainerRef.current;
            const containerRect = container.getBoundingClientRect();
            
            // Determine which two elements to show
            const isLastStep = activeStepIndex === steps.length - 1;
            let primaryElementIndex, secondaryElementIndex;
            
            if (isLastStep) {
              // For last step: show previous + current
              primaryElementIndex = activeStepIndex - 1;
              secondaryElementIndex = activeStepIndex;
            } else {
              // For other steps: show current + next
              primaryElementIndex = activeStepIndex;
              secondaryElementIndex = activeStepIndex + 1;
            }
            
            const primaryElement = stepElements[primaryElementIndex + 1]; // +1 for sr-only div
            const secondaryElement = stepElements[secondaryElementIndex + 1]; // +1 for sr-only div
            
            if (primaryElement && secondaryElement) {
              // Get the clicked element (always the active step)
              const clickedElement = stepElements[activeStepIndex + 1]; // +1 for sr-only div
              const clickedRect = clickedElement.getBoundingClientRect();
              
              // Calculate position to center the clicked element
              const containerCenter = containerRect.left + containerRect.width / 2;
              const clickedCenter = clickedRect.left + clickedRect.width / 2;
              const scrollOffset = clickedCenter - containerCenter;
              
              let targetScrollLeft = container.scrollLeft + scrollOffset;
              
              // Ensure scroll position stays within bounds
              const maxScrollLeft = container.scrollWidth - container.clientWidth;
              targetScrollLeft = Math.max(0, Math.min(targetScrollLeft, maxScrollLeft));
              
              // Only scroll if there's a meaningful difference
              if (Math.abs(container.scrollLeft - targetScrollLeft) > 10) {
                container.scrollTo({
                  left: targetScrollLeft,
                  behavior: 'smooth'
                });
              }
            }
          }
          
          // Update scroll indicators after scroll
          setTimeout(updateScrollState, 500);
        }
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [currentStep, steps]);

  // Initial scroll state and one-time hint
  useEffect(() => {
    if (scrollContainerRef.current) {
      updateScrollState();
      
      // Show one-time swipe hint if content overflows
      const hasSeenHint = localStorage.getItem('stepScrollHintShown');
      if (!hasSeenHint && !hasShownHint && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setTimeout(() => {
          if (scrollContainerRef.current) {
            const { scrollWidth, clientWidth } = scrollContainerRef.current;
            if (scrollWidth > clientWidth) {
              const originalScrollLeft = scrollContainerRef.current.scrollLeft;
              scrollContainerRef.current.scrollTo({ left: originalScrollLeft + 24, behavior: 'smooth' });
              
              setTimeout(() => {
                if (scrollContainerRef.current) {
                  scrollContainerRef.current.scrollTo({ left: originalScrollLeft, behavior: 'smooth' });
                }
              }, 600);
              
              setHasShownHint(true);
              localStorage.setItem('stepScrollHintShown', 'true');
            }
          }
        }, 1000);
      }
    }
  }, [hasShownHint]);

  // Handle scroll events for fade indicators
  const handleScroll = () => {
    updateScrollState();
  };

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

      {/* Mobile Layout - Horizontal scrolling with visual indicators */}
      <div className="sm:hidden">
        <div className="relative">
          {/* Left fade gradient */}
          {scrollState.canScrollLeft && (
            <div 
              className="absolute left-0 top-0 bottom-0 w-6 z-10 pointer-events-none"
              style={{
                background: `linear-gradient(to right, hsl(var(--background)), transparent)`
              }}
            />
          )}
          
          {/* Right fade gradient */}
          {scrollState.canScrollRight && (
            <div 
              className="absolute right-0 top-0 bottom-0 w-6 z-10 pointer-events-none"
              style={{
                background: `linear-gradient(to left, hsl(var(--background)), transparent)`
              }}
            />
          )}
          
          {/* Helper text for first-time users */}
          {scrollState.canScrollRight && !hasShownHint && !localStorage.getItem('stepScrollHintShown') && (
            <div className="absolute top-0 right-2 z-20 pointer-events-none">
              <div className="bg-muted/80 text-muted-foreground text-xs px-2 py-1 rounded-md animate-fade-in-slow">
                Swipe to see steps →
              </div>
            </div>
          )}
          
          <div 
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto pb-4 px-6 scrollbar-hide"
            onScroll={handleScroll}
            style={{ 
              scrollSnapType: 'x mandatory',
              WebkitOverflowScrolling: 'touch'
            }}
            aria-label="Step navigation"
            aria-roledescription="scrollable list"
          >
            <div className="sr-only" aria-live="polite">
              Swipe horizontally to view more steps
            </div>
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
    </div>
  );
}