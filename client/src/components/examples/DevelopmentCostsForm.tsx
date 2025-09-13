import { useState } from 'react';
import DevelopmentCostsForm from '../DevelopmentCostsForm';
import { type DevelopmentCosts } from '@shared/schema';

export default function DevelopmentCostsFormExample() {
  const [developmentCosts, setDevelopmentCosts] = useState<DevelopmentCosts>({
    hardCosts: [
      {
        id: "1",
        description: "Kitchen renovation",
        amount: 25000,
      },
      {
        id: "2", 
        description: "Bathroom remodel",
        amount: 15000,
      }
    ],
    softCosts: [
      {
        id: "3",
        description: "Architectural plans",
        amount: 5000,
      },
      {
        id: "4",
        description: "Permits and fees",
        amount: 3000,
      }
    ],
    totalHardCosts: 40000,
    totalSoftCosts: 8000,
    totalDevelopmentCosts: 48000,
  });
  
  return (
    <div className="max-w-6xl mx-auto p-6">
      <DevelopmentCostsForm 
        data={developmentCosts}
        onChange={setDevelopmentCosts}
      />
    </div>
  );
}