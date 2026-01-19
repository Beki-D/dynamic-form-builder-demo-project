import { z } from "zod";
import { requiredString, optionalString, phone, coordinate } from "@/lib/validations/primitives";

export const locationEditSchema = z.object({
  name: requiredString("Location name"),
  lat: coordinate("Latitude"),
  lng: coordinate("Longitude"),
  isPrimary: z.boolean().optional(),
  details: z.object({
    description: optionalString(),
    contact: z.object({
      name: optionalString(),
      phone: phone()
    }).optional()
  }).optional()
});