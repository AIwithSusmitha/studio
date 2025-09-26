'use server';

/**
 * @fileOverview This file defines a Genkit flow to fetch the prevailing interest rate based on current market conditions for different investment scenarios.
 *
 * - fetchInterestRate - An async function that calls the flow.
 * - FetchInterestRateInput - The input type for the fetchInterestRate function.
 * - FetchInterestRateOutput - The return type for the fetchInterestRate function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FetchInterestRateInputSchema = z.object({
  depositAmount: z.number().describe('The amount of money to be deposited.'),
  depositType: z
    .string()
    .describe(
      'The type of deposit, e.g., fixed deposit, recurring deposit, etc.'
    ),
  durationMonths: z.number().describe('The duration of the deposit in months.'),
  startDate: z.string().describe('The start date of the deposit (YYYY-MM-DD).'),
  isSeniorCitizen: z
    .boolean()
    .describe('Whether the depositor is a senior citizen.'),
});
export type FetchInterestRateInput = z.infer<typeof FetchInterestRateInputSchema>;

const FetchInterestRateOutputSchema = z.object({
  interestRate: z
    .number()
    .describe(
      'The prevailing interest rate for the given investment scenario.'
    ),
  depositScenarioSuggestion: z
    .string()
    .describe('Suggested deposit scenarios based on inputs.'),
});
export type FetchInterestRateOutput = z.infer<typeof FetchInterestRateOutputSchema>;

export async function fetchInterestRate(input: FetchInterestRateInput): Promise<FetchInterestRateOutput> {
  return fetchInterestRateFlow(input);
}

const fetchInterestRatePrompt = ai.definePrompt({
  name: 'fetchInterestRatePrompt',
  input: {schema: FetchInterestRateInputSchema},
  output: {schema: FetchInterestRateOutputSchema},
  prompt: `You are an expert financial advisor. Based on the current market conditions, and the following investment details, provide the most accurate prevailing interest rate. Also, suggest deposit scenarios.

Investment Details:
Deposit Amount: {{{depositAmount}}}
Deposit Type: {{{depositType}}}
Duration (Months): {{{durationMonths}}}
Start Date: {{{startDate}}}
Is Senior Citizen: {{{isSeniorCitizen}}}

Interest Rate:`, // The response should just be a number.
});

const fetchInterestRateFlow = ai.defineFlow(
  {
    name: 'fetchInterestRateFlow',
    inputSchema: FetchInterestRateInputSchema,
    outputSchema: FetchInterestRateOutputSchema,
  },
  async input => {
    const {output} = await fetchInterestRatePrompt(input);
    return output!;
  }
);
