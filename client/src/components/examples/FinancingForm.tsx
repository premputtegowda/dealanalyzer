import { useState } from 'react';
import FinancingForm from '../FinancingForm';
import { type Financing } from '@shared/schema';

export default function FinancingFormExample() {
  const [financing, setFinancing] = useState<Financing>({
    purchasePrice: 350000,
    downPaymentType: 'percentage',
    downPaymentAmount: 70000,
    downPaymentPercentage: 20,
    loanAmount: 280000,
    interestRate: 6.5,
    loanTermYears: 30,
    monthlyPayment: 1769.26,
    pmiRate: 0.5,
    closingCosts: 7000,
    propertyTaxes: 4200,
    insurance: 1200,
  });
  
  return (
    <div className="max-w-4xl mx-auto p-6">
      <FinancingForm 
        data={financing}
        onChange={setFinancing}
      />
    </div>
  );
}