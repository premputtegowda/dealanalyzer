import StepNavigation from '../StepNavigation';

export default function StepNavigationExample() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="border rounded-md p-4 mb-4 text-center text-muted-foreground">
        Content area for current step
      </div>
      <StepNavigation
        currentStep={2}
        totalSteps={3}
        onNext={() => console.log("Next clicked")}
        onPrevious={() => console.log("Previous clicked")}
        canNext={true}
        isLoading={false}
      />
    </div>
  );
}