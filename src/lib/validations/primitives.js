import { z } from "zod";

// Common string validations
export const requiredString = (fieldName) =>
  z.string().min(1, `${fieldName} is required`);

export const optionalString = () => z.string().optional();

export const email = () => z.string().email("Invalid email address");

export const phone = () =>
  z
    .string()
    .optional()
    .refine((val) => !val || /^(09\d{8}|\+251\d{9})$/.test(val), {
      message: "Invalid phone number"
    });

// Common number validations
export const requiredNumber = (fieldName) =>
  z.number({ invalid_type_error: `${fieldName} must be a number` });

export const optionalNumber = () => z.number().optional();

export const coordinate = (fieldName) =>
  z
    .number()
    .min(-180, `${fieldName} must be between -180 and 180`)
    .max(180, `${fieldName} must be between -180 and 180`);

// String length validations
export const stringWithLength = (min, max, fieldName) => {
  let validator = z.string();
  if (min)
    validator = validator.min(
      min,
      `${fieldName} must be at least ${min} characters`,
    );
  if (max)
    validator = validator.max(
      max,
      `${fieldName} must be at most ${max} characters`,
    );
  return validator;
};

// Dynamic field validator factory
export const createFieldValidator = (field) => {
  let validator;

  if (field.type === "number") {
    validator = z.number({
      invalid_type_error: `${field.label} must be a number`,
    });
    if (field.min !== null)
      validator = validator.min(field.min, `Minimum value is ${field.min}`);
    if (field.max !== null)
      validator = validator.max(field.max, `Maximum value is ${field.max}`);
    if (field.required) {
      validator = validator.refine(
        (val) => val !== undefined,
        `${field.label} is required`,
      );
    } else {
      validator = validator.optional();
    }
  } else if (field.type === "checkbox") {
    validator = z.boolean().optional();
  } else {
    validator = z.string();

    if (field.type === "email") {
      validator = validator.email("Invalid email address");
    }

    if (field.regex) {
      validator = validator.regex(
        new RegExp(field.regex),
        `Invalid ${field.label}`,
      );
    }

    if (field.minLength) {
      validator = validator.min(
        field.minLength,
        `Minimum ${field.minLength} characters required`,
      );
    }

    if (field.maxLength) {
      validator = validator.max(
        field.maxLength,
        `Maximum ${field.maxLength} characters allowed`,
      );
    }

    if (field.required) {
      validator = validator.min(1, `${field.label} is required`);
    } else {
      validator = validator.optional();
    }
  }

  return validator;
};
