import { z } from 'zod';

export const investmentCalculatorSchema = z
  .object({
    depositAmount: z.coerce
      .number({ invalid_type_error: 'Please enter a valid amount.' })
      .min(1000, 'Deposit amount must be at least ₹1,000.'),
    depositType: z.enum(['fixed-deposit', 'recurring-deposit'], {
      required_error: 'Please select a deposit type.',
    }),
    durationMonths: z.coerce
      .number({ invalid_type_error: 'Please enter valid months.' })
      .int()
      .min(0, 'Months must be non-negative.')
      .max(120, 'Maximum duration is 120 months (10 years).'),
    durationDays: z.coerce
      .number({ invalid_type_error: 'Please enter valid days.' })
      .int()
      .min(0, 'Days must be non-negative.')
      .max(364, 'Days must be less than 365.'),
    startDate: z.date({
      required_error: 'A start date is required.',
    }),
    isSeniorCitizen: z.boolean().default(false),
  })
  .refine(data => data.durationMonths > 0 || data.durationDays > 6, {
    message: 'Minimum investment duration is 7 days.',
    path: ['durationDays'],
  });

export type InvestmentCalculatorSchema = z.infer<
  typeof investmentCalculatorSchema
>;
