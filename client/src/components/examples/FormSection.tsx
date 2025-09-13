import FormSection from '../FormSection';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function FormSectionExample() {
  return (
    <FormSection 
      title="Example Section" 
      description="This is an example of a form section with some content"
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="example-input">Example Input</Label>
          <Input id="example-input" placeholder="Enter some text..." />
        </div>
      </div>
    </FormSection>
  );
}