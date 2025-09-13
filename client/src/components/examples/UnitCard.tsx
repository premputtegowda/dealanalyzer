import { useState } from 'react';
import UnitCard from '../UnitCard';
import { type Unit } from '@shared/schema';

export default function UnitCardExample() {
  const [unit, setUnit] = useState<Unit>({
    id: '1',
    bedrooms: 2,
    bathrooms: 1.5,
    squareFeet: 1200,
    rent: 1800,
  });
  
  return (
    <div className="p-6 max-w-md">
      <UnitCard
        unit={unit}
        onUpdate={setUnit}
        onRemove={() => console.log('Remove unit clicked')}
        showRemove={true}
        unitNumber={1}
      />
    </div>
  );
}