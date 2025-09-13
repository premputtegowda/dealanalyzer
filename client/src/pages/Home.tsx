import PropertyDetailsForm from "@/components/PropertyDetailsForm";

export default function Home() {
  return (
    <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 sm:mb-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            Analyze Your Real Estate Deal
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground px-2">
            Enter your property details to start analyzing potential returns and cash flow.
          </p>
        </div>
        <PropertyDetailsForm />
      </div>
    </div>
  );
}