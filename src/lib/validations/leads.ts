import { z } from 'zod';

export const leadFormSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters'),
  email: z
    .string()
    .email('Please enter a valid email address'),
  phone: z
    .string()
    .min(10, 'Please enter a valid phone number')
    .regex(
      /^[\d\s\-\(\)\+]+$/,
      'Please enter a valid phone number'
    ),
  service: z.string().optional(),
  message: z
    .string()
    .max(1000, 'Message must be less than 1000 characters')
    .optional(),
  preferredContact: z
    .enum(['phone', 'email', 'text'])
    .default('phone'),
  urgency: z
    .enum(['normal', 'urgent', 'emergency'])
    .default('normal'),
});

// Use z.input for form data (allows optional fields before defaults are applied)
export type LeadFormData = z.input<typeof leadFormSchema>;
// Use z.infer for validated/output data (after defaults are applied)
export type LeadFormOutput = z.infer<typeof leadFormSchema>;

// Extended schema for server-side with additional fields
export const createLeadSchema = leadFormSchema.extend({
  source: z.string().optional(),
  landingPage: z.string().optional(),
  utmSource: z.string().optional(),
  utmMedium: z.string().optional(),
  utmCampaign: z.string().optional(),
  ipAddress: z.string().optional(),
  userAgent: z.string().optional(),
});

export type CreateLeadData = z.infer<typeof createLeadSchema>;
