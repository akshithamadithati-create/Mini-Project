
import { z } from 'zod';

export const travellerSchema = z.object({
  travellers: z
    .array(
      z.object({
        name: z.string().min(3, 'Name must contain at least 3 characters'),

        email: z.string().email('Please enter a valid email address'),

        phone: z
          .string()
          .regex(/^[0-9]{10}$/, 'Phone number must contain exactly 10 digits'),
      })
    )
    .min(1, 'At least one traveller is required')
    .max(6, 'Maximum 6 travellers are allowed'),
});

export type TravellerFormData = z.infer<typeof travellerSchema>;
