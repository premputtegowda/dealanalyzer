import StepIndicator from '../StepIndicator';

export default function StepIndicatorExample() {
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
      title: "Review",
      description: "Final review and analysis"
    }
  ];
  
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <StepIndicator 
        steps={steps}
        currentStep={2}
        completedSteps={[1]}
        onStepClick={(stepId) => console.log(`Step ${stepId} clicked`)}
      />
    </div>
  );
}