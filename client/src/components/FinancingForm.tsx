import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { type Financing } from "@shared/schema";
import FormSection from "./FormSection";

interface FinancingFormProps {
  data: Financing;
  onChange: (data: Financing) => void;
}

// Utility function to calculate monthly payment
const calculateMonthlyPayment = (principal: number, annualRate: number, years: number): number => {
  if (principal <= 0 || annualRate <= 0 || years <= 0) return 0;
  
  const monthlyRate = annualRate / 100 / 12;
  const numPayments = years * 12;
  
  const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
    (Math.pow(1 + monthlyRate, numPayments) - 1);
  
  return Math.round(monthlyPayment * 100) / 100;
};

export default function FinancingForm({ data, onChange }: FinancingFormProps) {
  const [financing, setFinancing] = useState<Financing>(data);

  const updateFinancing = (updates: Partial<Financing>) => {
    const updated = { ...financing, ...updates };
    
    // Auto-calculate based on down payment type
    if ('purchasePrice' in updates || 'downPaymentAmount' in updates || 'downPaymentPercentage' in updates || 'downPaymentType' in updates) {
      if (updated.downPaymentType === 'percentage') {
        updated.downPaymentAmount = Math.round((updated.purchasePrice * updated.downPaymentPercentage / 100) * 100) / 100;
      } else {
        updated.downPaymentPercentage = updated.purchasePrice > 0 ? 
          Math.round((updated.downPaymentAmount / updated.purchasePrice * 100) * 100) / 100 : 0;
      }
      updated.loanAmount = Math.max(0, updated.purchasePrice - updated.downPaymentAmount);
    }
    
    // Auto-calculate monthly payment
    if ('loanAmount' in updates || 'interestRate' in updates || 'loanTermYears' in updates || updated.loanAmount !== financing.loanAmount) {
      updated.monthlyPayment = calculateMonthlyPayment(updated.loanAmount, updated.interestRate, updated.loanTermYears);
    }
    
    setFinancing(updated);
    onChange(updated);
  };

  useEffect(() => {
    setFinancing(data);
  }, [data]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <FormSection 
      title="Financing Details" 
      description="Enter loan and financing information for your property"
    >
      <div className="space-y-6">
        {/* Purchase Price */}
        <div className="space-y-2">
          <Label htmlFor="purchase-price" className="text-sm font-medium text-foreground">
            Purchase Price *
          </Label>
          <Input
            id="purchase-price"
            type="number"
            min="0"
            step="1000"
            value={financing.purchasePrice || ''}
            onChange={(e) => updateFinancing({ purchasePrice: Number(e.target.value) || 0 })}
            placeholder="$0"
            data-testid="input-purchase-price"
            className="w-full"
          />
        </div>

        {/* Down Payment Section */}
        <div className="space-y-4">
          <Label className="text-sm font-medium text-foreground">Down Payment</Label>
          
          <div className="flex flex-col sm:flex-row gap-2">
            <Select 
              value={financing.downPaymentType} 
              onValueChange={(value: "amount" | "percentage") => updateFinancing({ downPaymentType: value })}
            >
              <SelectTrigger className="w-full sm:w-32" data-testid="select-down-payment-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="amount">Amount</SelectItem>
                <SelectItem value="percentage">Percentage</SelectItem>
              </SelectContent>
            </Select>
            
            {financing.downPaymentType === 'amount' ? (
              <Input
                type="number"
                min="0"
                step="1000"
                value={financing.downPaymentAmount || ''}
                onChange={(e) => updateFinancing({ downPaymentAmount: Number(e.target.value) || 0 })}
                placeholder="$0"
                data-testid="input-down-payment-amount"
                className="w-full sm:flex-1"
              />
            ) : (
              <Input
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={financing.downPaymentPercentage || ''}
                onChange={(e) => updateFinancing({ downPaymentPercentage: Number(e.target.value) || 0 })}
                placeholder="0%"
                data-testid="input-down-payment-percentage"
                className="w-full sm:flex-1"
              />
            )}
          </div>
          
          <div className="text-sm text-muted-foreground">
            Down payment: {formatCurrency(financing.downPaymentAmount)} ({financing.downPaymentPercentage.toFixed(1)}%)
          </div>
        </div>

        {/* Loan Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium text-foreground">
              Loan Amount
            </Label>
            <Input
              type="number"
              value={financing.loanAmount}
              disabled
              className="bg-muted text-muted-foreground"
              data-testid="input-loan-amount"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="interest-rate" className="text-sm font-medium text-foreground">
              Interest Rate (%) *
            </Label>
            <Input
              id="interest-rate"
              type="number"
              min="0"
              max="50"
              step="0.01"
              value={financing.interestRate || ''}
              onChange={(e) => updateFinancing({ interestRate: Number(e.target.value) || 0 })}
              placeholder="0.00"
              data-testid="input-interest-rate"
              className="w-full"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="loan-term" className="text-sm font-medium text-foreground">
              Loan Term (Years) *
            </Label>
            <Select 
              value={financing.loanTermYears.toString()} 
              onValueChange={(value) => updateFinancing({ loanTermYears: Number(value) })}
            >
              <SelectTrigger data-testid="select-loan-term">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="15">15 years</SelectItem>
                <SelectItem value="20">20 years</SelectItem>
                <SelectItem value="25">25 years</SelectItem>
                <SelectItem value="30">30 years</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label className="text-sm font-medium text-foreground">
              Monthly Payment
            </Label>
            <Input
              type="text"
              value={formatCurrency(financing.monthlyPayment)}
              disabled
              className="bg-muted text-muted-foreground font-semibold"
              data-testid="input-monthly-payment"
            />
          </div>
        </div>

        {/* Additional Costs */}
        <div className="border-t border-border pt-6">
          <h4 className="text-base sm:text-lg font-medium text-foreground mb-4">Additional Costs (Optional)</h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="pmi-rate" className="text-sm font-medium text-foreground">
                PMI Rate (%)
              </Label>
              <Input
                id="pmi-rate"
                type="number"
                min="0"
                max="10"
                step="0.01"
                value={financing.pmiRate || ''}
                onChange={(e) => updateFinancing({ pmiRate: Number(e.target.value) || undefined })}
                placeholder="0.00"
                data-testid="input-pmi-rate"
                className="w-full"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="closing-costs" className="text-sm font-medium text-foreground">
                Closing Costs
              </Label>
              <Input
                id="closing-costs"
                type="number"
                min="0"
                step="100"
                value={financing.closingCosts || ''}
                onChange={(e) => updateFinancing({ closingCosts: Number(e.target.value) || undefined })}
                placeholder="$0"
                data-testid="input-closing-costs"
                className="w-full"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="property-taxes" className="text-sm font-medium text-foreground">
                Annual Property Taxes
              </Label>
              <Input
                id="property-taxes"
                type="number"
                min="0"
                step="100"
                value={financing.propertyTaxes || ''}
                onChange={(e) => updateFinancing({ propertyTaxes: Number(e.target.value) || undefined })}
                placeholder="$0"
                data-testid="input-property-taxes"
                className="w-full"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="insurance" className="text-sm font-medium text-foreground">
                Annual Insurance
              </Label>
              <Input
                id="insurance"
                type="number"
                min="0"
                step="100"
                value={financing.insurance || ''}
                onChange={(e) => updateFinancing({ insurance: Number(e.target.value) || undefined })}
                placeholder="$0"
                data-testid="input-insurance"
                className="w-full"
              />
            </div>
          </div>
        </div>

        {/* Summary */}
        {financing.purchasePrice > 0 && (
          <div className="bg-accent/50 rounded-md p-3 sm:p-4 border border-accent-border">
            <h4 className="text-sm font-medium text-foreground mb-2">Financing Summary</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              <div className="text-muted-foreground">Purchase Price:</div>
              <div className="font-medium text-foreground">{formatCurrency(financing.purchasePrice)}</div>
              
              <div className="text-muted-foreground">Down Payment:</div>
              <div className="font-medium text-foreground">{formatCurrency(financing.downPaymentAmount)}</div>
              
              <div className="text-muted-foreground">Loan Amount:</div>
              <div className="font-medium text-foreground">{formatCurrency(financing.loanAmount)}</div>
              
              <div className="text-muted-foreground">Monthly P&I:</div>
              <div className="font-medium text-primary">{formatCurrency(financing.monthlyPayment)}</div>
            </div>
          </div>
        )}
      </div>
    </FormSection>
  );
}