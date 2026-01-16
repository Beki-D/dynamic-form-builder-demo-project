import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

/**
 * Dynamically creates a Zod validation schema from form field definitions
 * Supports: text, email, number, checkbox with various validation rules
 */
const createZodSchema = (fields) => {
  const shape = {};
  fields.forEach((field) => {
    let validator;
    
    // Handle number fields with min/max validation
    if (field.type === "number") {
      validator = z.number({ invalid_type_error: `${field.label} must be a number` });
      if (field.min !== null) validator = validator.min(field.min, `Minimum value is ${field.min}`);
      if (field.max !== null) validator = validator.max(field.max, `Maximum value is ${field.max}`);
      if (field.required) {
        validator = validator.refine(val => val !== undefined, `${field.label} is required`);
      } else {
        validator = validator.optional();
      }
    // Handle checkbox fields (boolean)
    } else if (field.type === "checkbox") {
      validator = z.boolean().optional();
    // Handle text-based fields (text, email, textarea) with various validations
    } else {
      validator = z.string();
      
      if (field.type === "email") {
        validator = validator.email("Invalid email address");
      }
      
      if (field.regex) {
        validator = validator.regex(new RegExp(field.regex), `Invalid ${field.label}`);
      }
      
      if (field.minLength) {
        validator = validator.min(field.minLength, `Minimum ${field.minLength} characters required`);
      }
      
      if (field.maxLength) {
        validator = validator.max(field.maxLength, `Maximum ${field.maxLength} characters allowed`);
      }
      
      if (field.required) {
        validator = validator.min(1, `${field.label} is required`);
      } else {
        validator = validator.optional();
      }
    }
    
    shape[field.name] = validator;
  });
  return z.object(shape);
};

export default function DynamicForm({ formSchema, onSubmit, isLoading }) {
  // Generate Zod schema from form field definitions
  const schema = createZodSchema(formSchema.fields);
  
  // Initialize React Hook Form with Zod validation
  const { register, handleSubmit, formState: { errors }, setValue } = useForm({
    resolver: zodResolver(schema),
  });

  /**
   * Renders appropriate input component based on field type
   * Supports: text, email, number, textarea, select, radio, checkbox
   */
  const renderField = (field) => {
    const error = errors[field.name];

    switch (field.type) {
      case "textarea":
        return (
          <div key={field.name} className="space-y-2">
            <Label htmlFor={field.name}>
              {field.label} {field.required && <span className="text-red-500">*</span>}
            </Label>
            <Textarea id={field.name} {...register(field.name)} />
            {error && <p className="text-sm text-red-500">{error.message}</p>}
          </div>
        );

      case "select":
        return (
          <div key={field.name} className="space-y-2">
            <Label htmlFor={field.name}>
              {field.label} {field.required && <span className="text-red-500">*</span>}
            </Label>
            <Select onValueChange={(value) => setValue(field.name, value)}>
              <SelectTrigger>
                <SelectValue placeholder={`Select ${field.label}`} />
              </SelectTrigger>
              <SelectContent>
                {field.options.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {error && <p className="text-sm text-red-500">{error.message}</p>}
          </div>
        );

      case "radio":
        return (
          <div key={field.name} className="space-y-2">
            <Label>
              {field.label} {field.required && <span className="text-red-500">*</span>}
            </Label>
            <RadioGroup onValueChange={(value) => setValue(field.name, value)}>
              {field.options.map((option) => (
                <div key={option} className="flex items-center space-x-2">
                  <RadioGroupItem value={option} id={`${field.name}-${option}`} />
                  <Label htmlFor={`${field.name}-${option}`}>{option}</Label>
                </div>
              ))}
            </RadioGroup>
            {error && <p className="text-sm text-red-500">{error.message}</p>}
          </div>
        );

      case "checkbox":
        return (
          <div key={field.name} className="flex items-center space-x-2">
            <input
              type="checkbox"
              id={field.name}
              {...register(field.name)}
              className="h-4 w-4 rounded border-slate-300"
            />
            <Label htmlFor={field.name}>
              {field.label}
            </Label>
            {error && <p className="text-sm text-red-500">{error.message}</p>}
          </div>
        );

      case "number":
        return (
          <div key={field.name} className="space-y-2">
            <Label htmlFor={field.name}>
              {field.label} {field.required && <span className="text-red-500">*</span>}
            </Label>
            <Input
              id={field.name}
              type="number"
              {...register(field.name, { valueAsNumber: true })}
            />
            {error && <p className="text-sm text-red-500">{error.message}</p>}
          </div>
        );

      default:
        return (
          <div key={field.name} className="space-y-2">
            <Label htmlFor={field.name}>
              {field.label} {field.required && <span className="text-red-500">*</span>}
            </Label>
            <Input id={field.name} type={field.type || "text"} {...register(field.name)} />
            {error && <p className="text-sm text-red-500">{error.message}</p>}
          </div>
        );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl mx-auto p-6">
      <div>
        <h2 className="text-2xl font-bold">{formSchema.title}</h2>
        <p className="text-slate-600 mt-1">{formSchema.description}</p>
      </div>
      {formSchema.fields.map(renderField)}
      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? "Submitting..." : "Submit"}
      </Button>
    </form>
  );
}
