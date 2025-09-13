import { useState } from 'react';
import PropertyTypeSelector from '../PropertyTypeSelector';
import { type PropertyType } from '@shared/schema';

export default function PropertyTypeSelectorExample() {
  const [selectedType, setSelectedType] = useState<PropertyType>('single-family');
  
  return (
    <div className="p-6 space-y-4">
      <h3 className="text-lg font-semibold">Property Type Selector</h3>
      <PropertyTypeSelector 
        selectedType={selectedType}
        onTypeChange={setSelectedType}
      />
      <p className="text-sm text-muted-foreground">
        Selected: {selectedType}
      </p>
    </div>
  );
}