import { z } from "zod";
import { createFieldValidator } from "@/lib/validations/primitives";

/**
 * Dynamically creates a Zod validation schema from form field definitions
 * Uses common validation primitives for consistency
 */
export const createDynamicFormSchema = (fields) => {
  const shape = {};
  fields.forEach((field) => {
    shape[field.name] = createFieldValidator(field);
  });
  return z.object(shape);
};