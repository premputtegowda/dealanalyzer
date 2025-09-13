import { useState } from 'react';
import PropertyDetailsStep from '../PropertyDetailsStep';
import { type PropertyDetails } from '@shared/schema';

export default function PropertyDetailsStepExample() {
  const [propertyDetails, setPropertyDetails] = useState<PropertyDetails>({
    address: "123 Main St, Anytown USA",
    propertyType: "multifamily",
    units: [
      {
        id: "1",
        bedrooms: 2,
        bathrooms: 1,
        squareFeet: 900,
        rent: 1200,
      },
      {
        id: "2",
        bedrooms: 1,
        bathrooms: 1,
        squareFeet: 650,
        rent: 950,
      }
    ],
  });
  
  return (
    <div className="max-w-4xl mx-auto p-6">
      <PropertyDetailsStep
        data={propertyDetails}
        onChange={setPropertyDetails}
      />
    </div>
  );
}