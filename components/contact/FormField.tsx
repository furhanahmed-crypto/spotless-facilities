import { Label } from "@/components/ui/label";

type FormFieldProps = {
  id: string;
  label: string;
  isOptional?: boolean;
  error?: string;
  children: React.ReactNode;
};

// A label, its input (children) and the error message below it.
export function FormField({ id, label, isOptional, error, children }: FormFieldProps) {
  return (
    <div className="space-y-2.5">
      <Label htmlFor={id} className="text-base">
        {label}
        {isOptional && (
          <span className="font-normal text-muted-foreground">(optional)</span>
        )}
      </Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
